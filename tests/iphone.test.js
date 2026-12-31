'use strict';
/* node --test : détection iOS/iPadOS et réveil AudioContext dans iphone.js. */
const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'iphone.js'), 'utf8');

function charger({ userAgent, maxTouchPoints = 0, AudioContext, webkitAudioContext } = {}) {
  const ecouteurs = new Map();
  const document = {
    hidden: false,
    addEventListener(type, fn) {
      if (!ecouteurs.has(type)) ecouteurs.set(type, []);
      ecouteurs.get(type).push(fn);
    }
  };
  const navigator = { userAgent, maxTouchPoints };
  const window = {};
  if (AudioContext !== undefined) window.AudioContext = AudioContext;
  if (webkitAudioContext !== undefined) window.webkitAudioContext = webkitAudioContext;
  const ctx = {
    window,
    navigator,
    document,
    location: { protocol: 'http:', hostname: 'localhost' },
    matchMedia: () => ({ matches: false }),
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };
  vm.runInNewContext(src, ctx, { filename: 'iphone.js' });
  const declencher = (type) => { for (const fn of ecouteurs.get(type) || []) fn(); };
  return { Pont: window.Pont, declencher };
}

test('Pont.iOS : détecte iPhone, iPad, iPod et iPadOS en mode bureau sans navigator.platform', () => {
  const cas = [
    ['iPhone Safari', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15', 5, true],
    ['iPad ancien UA', 'Mozilla/5.0 (iPad; CPU OS 12_5 like Mac OS X) AppleWebKit/605.1.15', 5, true],
    ['iPod touch', 'Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15', 5, true],
    ['iPadOS Safari mode bureau', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', 5, true],
    ['macOS desktop (0 point tactile)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', 0, false],
    ['macOS desktop (1 point tactile)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36', 1, false],
    ['Android tactile', 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/125.0.0.0 Mobile Safari/537.36', 5, false],
    ['Windows tactile', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36', 10, false]
  ];
  for (const [nom, userAgent, maxTouchPoints, attendu] of cas) {
    const { Pont } = charger({ userAgent, maxTouchPoints });
    ok.equal(Pont.iOS, attendu, nom);
  }
});

test('AudioContext : créé directement sans webkitAudioContext et réutilisé au geste', () => {
  let crees = 0, reprises = 0;
  class FakeAudioContext {
    constructor() { crees++; this.state = 'suspended'; }
    resume() { reprises++; this.state = 'running'; return Promise.resolve(); }
  }
  const { declencher } = charger({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
    maxTouchPoints: 5,
    AudioContext: FakeAudioContext
  });
  ok.equal(crees, 0);
  declencher('pointerup');
  ok.equal(crees, 1);
  ok.equal(reprises, 1);
  declencher('click');
  ok.equal(crees, 1, 'une seule instance AudioContext créée');
  ok.equal(reprises, 1, 'resume non rappelé si déjà running');
});

test('AudioContext absent : pas de repli webkitAudioContext et aucune erreur au geste ni au bip', () => {
  let webkitAppele = 0;
  class FakeWebkitAudioContext {
    constructor() { webkitAppele++; }
  }
  const { Pont, declencher } = charger({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)',
    maxTouchPoints: 5,
    webkitAudioContext: FakeWebkitAudioContext
  });
  ok.doesNotThrow(() => declencher('touchend'));
  ok.equal(webkitAppele, 0);
  ok.doesNotThrow(() => Pont.essai(false));
  Pont.stop();
});

test('iphone.js : n’utilise plus navigator.platform ni webkitAudioContext', () => {
  ok.ok(!src.includes('navigator.platform'));
  ok.ok(!src.includes('webkitAudioContext'));
});
