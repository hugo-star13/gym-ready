# AGENTS.md

Instructions for contributors and coding agents working in `hugo-star13/gym-ready`.

## Architecture & Guardrails

- **Zero-build web app**: Plain HTML, CSS, and classic JavaScript scripts loaded in global scope via `index.html` with no bundler, transpiler, or runtime npm dependencies (`package.json` is dev-only).
- **GitHub Pages & offline PWA**: Hosted from the repository root on `main` (`.nojekyll`). Keep offline service worker caching in `sw.js` (`FICHIERS`) aligned with `index.html`. Do **not** add dev-only configuration files (`package.json`, `biome.json`, `.husky/`, `.github/`, etc.) to `FICHIERS` in `sw.js`.
- **Release versioning**: Do **not** modify `VERSION` or `LOT` in `app.js`, `sw.js`, or `iphone.js` unless releasing an app update (and updating `nouveautes.js` and `CHANGELOG.md` accordingly).
- **Excluded generated/asset files**: `police.css` (inline base64 WOFF2 font data) and `gestes3d/` (generated 3D pose data hashed into `LOT`) are excluded from Biome formatting and linting in `biome.json`.

## Local Setup

Install dev-only tooling (`@biomejs/biome`, `husky`, `lint-staged`) and activate Git hooks:

```bash
npm ci
```

`npm ci` runs the `prepare` script (`husky`) to register `.husky/pre-commit` without modifying any runtime app files.

## Verification Commands (Local & CI Parity)

Run the exact same strict checks that `.github/workflows/lint.yml` runs on every pull request and push to `main`:

```bash
npm run lint
npm run format:check
node --test tests/*.test.js
```

You can also run `npm test` (which invokes `node --test tests/*.test.js`).

To format files automatically with Biome before committing:

```bash
npm run format
```

## Pre-commit Hook Behavior

- `.husky/pre-commit` runs `npx lint-staged` in strict mode on staged `.js`, `.css`, and `.json` files.
- `lint-staged` executes `biome lint --no-errors-on-unmatched` and `biome format --no-errors-on-unmatched` on staged files and blocks the commit on any non-zero exit code.
- Do not bypass hooks (`--no-verify`) or disable core Biome correctness rules to make checks pass.
