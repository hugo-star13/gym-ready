'use strict';
/* déploiement Pages : seuls les fichiers d'exécution sont préparés, tous les FICHIERS de sw.js sont présents */
const test = require('node:test');
const ok = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const R = path.join(__dirname, '..');
const {
  EXCLUDED_PATHS,
  REQUIRED_ROOT_FILES,
  RUNTIME_DIRS,
  parseFichiers,
  stagePages,
} = require('../.github/scripts/stage-pages.js');

test('stage-pages : copie les fichiers d’exécution, vérifie FICHIERS et exclut tests/ et docs', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gym-ready-stage-'));
  const outDir = path.join(tmp, 'site');
  const checksumsPath = path.join(tmp, 'SHA256SUMS.txt');

  try {
    const result = stagePages({ sourceRoot: R, outDir, checksumsPath });
    ok.ok(result.stagedFilesCount > 100);

    for (const f of REQUIRED_ROOT_FILES) {
      ok.ok(fs.existsSync(path.join(outDir, f)), `missing required file: ${f}`);
    }

    const fichiers = parseFichiers(fs.readFileSync(path.join(R, 'sw.js'), 'utf8'));
    for (const entry of fichiers) {
      const rel = entry === './' ? 'index.html' : entry;
      ok.ok(fs.existsSync(path.join(outDir, rel)), `missing FICHIERS entry: ${entry}`);
    }

    for (const dir of RUNTIME_DIRS) {
      const full = path.join(outDir, dir);
      ok.ok(fs.statSync(full).isDirectory(), `missing runtime dir: ${dir}`);
      ok.ok(fs.readdirSync(full).length > 0, `empty runtime dir: ${dir}`);
    }

    for (const excluded of EXCLUDED_PATHS) {
      ok.equal(fs.existsSync(path.join(outDir, excluded)), false, `excluded path leaked: ${excluded}`);
    }

    const manifest = fs.readFileSync(checksumsPath, 'utf8').trim().split('\n');
    ok.equal(manifest.length, result.stagedFilesCount);
    ok.match(manifest[0], /^[a-f0-9]{64}  .+$/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('stage-pages : échoue si un fichier déclaré dans FICHIERS est absent', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gym-ready-stage-fail-'));
  const fakeRepo = path.join(tmp, 'repo');
  const outDir = path.join(tmp, 'site');

  try {
    fs.mkdirSync(fakeRepo, { recursive: true });
    fs.writeFileSync(path.join(fakeRepo, '.nojekyll'), '');
    fs.writeFileSync(path.join(fakeRepo, 'index.html'), '<!doctype html>');
    fs.writeFileSync(path.join(fakeRepo, 'manifest.webmanifest'), '{}');
    fs.writeFileSync(
      path.join(fakeRepo, 'sw.js'),
      "const FICHIERS = ['./', 'index.html', 'fichier-absent.js'];\n"
    );

    ok.throws(
      () => stagePages({ sourceRoot: fakeRepo, outDir }),
      /fichier-absent\.js/
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
