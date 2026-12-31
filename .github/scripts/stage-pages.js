'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const REQUIRED_ROOT_FILES = [
  '.nojekyll',
  'sw.js',
  'manifest.webmanifest',
  'index.html',
];

const RUNTIME_DIRS = [
  'icons',
  'langues',
  'img',
  'anim',
  'barres',
  'gestes3d',
];

const EXCLUDED_PATHS = [
  'tests',
  'README.md',
  'CHANGELOG.md',
  '.github',
  '.git',
];

function parseFichiers(swSource) {
  const match = /const\s+FICHIERS\s*=\s*(\[[\s\S]*?\]);/.exec(swSource);
  if (!match) {
    throw new Error('Could not find FICHIERS array in sw.js');
  }
  const fichiers = vm.runInNewContext(match[1], Object.create(null));
  if (!Array.isArray(fichiers) || fichiers.length === 0) {
    throw new Error('FICHIERS in sw.js must be a non-empty array');
  }
  for (const entry of fichiers) {
    if (typeof entry !== 'string' || entry.length === 0) {
      throw new Error(`Invalid FICHIERS entry: ${JSON.stringify(entry)}`);
    }
    if (entry !== './') {
      if (path.isAbsolute(entry) || entry.includes('\\')) {
        throw new Error(`Unsafe FICHIERS path: ${entry}`);
      }
      const normalized = path.posix.normalize(entry);
      if (normalized.startsWith('..') || normalized === '.') {
        throw new Error(`Unsafe FICHIERS path: ${entry}`);
      }
    }
  }
  return fichiers;
}

function collectFiles(rootDir, currentDir = rootDir, out = []) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(rootDir, fullPath, out);
    } else if (entry.isFile()) {
      out.push(path.relative(rootDir, fullPath).split(path.sep).join('/'));
    }
  }
  return out;
}

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function copyFileIntoStage(sourceRoot, outDir, relPath) {
  const src = path.join(sourceRoot, relPath);
  if (!fs.existsSync(src) || !fs.statSync(src).isFile()) {
    throw new Error(`Required runtime file missing in source: ${relPath}`);
  }
  const dest = path.join(outDir, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function stagePages({ sourceRoot, outDir, checksumsPath = null }) {
  const resolvedSource = path.resolve(sourceRoot);
  const resolvedOut = path.resolve(outDir);

  if (resolvedOut === resolvedSource) {
    throw new Error('Output directory must be different from source directory');
  }

  const swPath = path.join(resolvedSource, 'sw.js');
  if (!fs.existsSync(swPath)) {
    throw new Error(`sw.js not found in ${resolvedSource}`);
  }
  const fichiers = parseFichiers(fs.readFileSync(swPath, 'utf8'));

  fs.rmSync(resolvedOut, { recursive: true, force: true });
  fs.mkdirSync(resolvedOut, { recursive: true });

  // Copy required root runtime files
  for (const relPath of REQUIRED_ROOT_FILES) {
    copyFileIntoStage(resolvedSource, resolvedOut, relPath);
  }

  // Copy every file listed in sw.js FICHIERS
  for (const entry of fichiers) {
    if (entry === './') continue;
    copyFileIntoStage(resolvedSource, resolvedOut, entry);
  }

  // Copy runtime asset directories
  for (const dirName of RUNTIME_DIRS) {
    const srcDir = path.join(resolvedSource, dirName);
    if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) {
      throw new Error(`Required runtime directory missing in source: ${dirName}/`);
    }
    const destDir = path.join(resolvedOut, dirName);
    fs.cpSync(srcDir, destDir, { recursive: true });
  }

  // Verify required root files exist in staged output
  for (const relPath of REQUIRED_ROOT_FILES) {
    const staged = path.join(resolvedOut, relPath);
    if (!fs.existsSync(staged) || !fs.statSync(staged).isFile()) {
      throw new Error(`Staged output missing required file: ${relPath}`);
    }
  }

  // Verify every FICHIERS entry exists in staged output
  for (const entry of fichiers) {
    const relPath = entry === './' ? 'index.html' : entry;
    const staged = path.join(resolvedOut, relPath);
    if (!fs.existsSync(staged) || !fs.statSync(staged).isFile()) {
      throw new Error(`Staged output missing FICHIERS entry: ${entry}`);
    }
  }

  // Verify runtime directories are present and non-empty
  for (const dirName of RUNTIME_DIRS) {
    const stagedDir = path.join(resolvedOut, dirName);
    if (!fs.existsSync(stagedDir) || !fs.statSync(stagedDir).isDirectory()) {
      throw new Error(`Staged output missing runtime directory: ${dirName}/`);
    }
    if (fs.readdirSync(stagedDir).length === 0) {
      throw new Error(`Staged runtime directory is empty: ${dirName}/`);
    }
  }

  // Verify excluded non-runtime files and directories are absent
  for (const excluded of EXCLUDED_PATHS) {
    const stagedExcluded = path.join(resolvedOut, excluded);
    if (fs.existsSync(stagedExcluded)) {
      throw new Error(`Excluded non-runtime path found in staged output: ${excluded}`);
    }
  }

  const stagedFiles = collectFiles(resolvedOut);
  let manifestText = null;
  if (checksumsPath) {
    const lines = stagedFiles.map((relPath) => `${sha256File(path.join(resolvedOut, relPath))}  ${relPath}`);
    manifestText = `${lines.join('\n')}\n`;
    const resolvedChecksums = path.resolve(checksumsPath);
    fs.mkdirSync(path.dirname(resolvedChecksums), { recursive: true });
    fs.writeFileSync(resolvedChecksums, manifestText, 'utf8');
  }

  return {
    outDir: resolvedOut,
    fichiersCount: fichiers.length,
    stagedFilesCount: stagedFiles.length,
    checksumsPath: checksumsPath ? path.resolve(checksumsPath) : null,
  };
}

function main(argv) {
  let outDir = null;
  let checksumsPath = null;
  let sourceRoot = path.resolve(__dirname, '..', '..');

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--checksums') {
      checksumsPath = argv[++i];
      if (!checksumsPath) throw new Error('--checksums requires a file path');
    } else if (arg === '--source') {
      sourceRoot = argv[++i];
      if (!sourceRoot) throw new Error('--source requires a directory path');
    } else if (!outDir) {
      outDir = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }

  if (!outDir) {
    outDir = path.join(sourceRoot, '_site');
  }

  const result = stagePages({ sourceRoot, outDir, checksumsPath });
  console.log(
    `Staged ${result.stagedFilesCount} runtime files into ${result.outDir} ` +
    `(verified ${result.fichiersCount} FICHIERS entries).`
  );
  if (result.checksumsPath) {
    console.log(`Wrote SHA-256 checksum manifest to ${result.checksumsPath}.`);
  }
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`ERROR: ${err.message}`);
    process.exit(1);
  }
}

module.exports = {
  EXCLUDED_PATHS,
  REQUIRED_ROOT_FILES,
  RUNTIME_DIRS,
  parseFichiers,
  stagePages,
};
