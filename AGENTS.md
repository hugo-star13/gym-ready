# AGENTS.md

Instructions for contributors and coding agents working on `gym-ready`.

## Repository Constraints

- Static HTML, CSS, and JavaScript served directly from the root of `main` on GitHub Pages (no build step).
- **Do not add `package.json`, `package-lock.json`, or `node_modules/` to the repository root.** Install any temporary test tooling (such as Playwright) in an isolated temporary directory outside the repository.
- When changing app files, images, or `VERSION`, keep `sw.js` (`VERSION`, `FICHIERS`, `LOT`), `app.js` (`VERSION`), and `iphone.js` (`LOT`) in sync (verified by `tests/regles.test.js`).

## Test Commands

These commands match `.github/workflows/ci.yml`.

### Quick Local Run (no browser required)

Runs all unit tests and skips browser E2E tests if Playwright or Chrome is absent:

```bash
node --test tests/*.test.js
```

### Unit Tests (UTC and Europe/Zurich DST)

Run the full unit test suite under `UTC`:

```bash
TZ=UTC node --test tests/alerte.test.js tests/langues.test.js tests/nouveautes.test.js tests/regles.test.js tests/streak.test.js
```

Run the full unit test suite under `Europe/Zurich` (verifies daylight saving time transitions):

```bash
TZ=Europe/Zurich node --test tests/alerte.test.js tests/langues.test.js tests/nouveautes.test.js tests/regles.test.js tests/streak.test.js
```

Run only the DST-sensitive streak tests:

```bash
TZ=Europe/Zurich node --test tests/streak.test.js
```

### Playwright E2E Tests (strict mode)

Install Playwright in an isolated temporary directory (outside the repo root), point `NODE_PATH` to it, and run with `REQUIRE_E2E=1` so missing Playwright or Chrome fails instead of skipping silently:

```bash
PW_DIR=/tmp/pw
mkdir -p "$PW_DIR"
(cd "$PW_DIR" && npm install --no-save --no-package-lock playwright@1.52.0)
NODE_PATH="$PW_DIR/node_modules" CHROME=/usr/bin/google-chrome REQUIRE_E2E=1 node --test tests/parcours.test.js
```

If `/usr/bin/google-chrome` is not installed locally, omit `CHROME` and install Playwright's Chromium binary first:

```bash
"$PW_DIR/node_modules/.bin/playwright" install chromium
NODE_PATH="$PW_DIR/node_modules" REQUIRE_E2E=1 node --test tests/parcours.test.js
```
