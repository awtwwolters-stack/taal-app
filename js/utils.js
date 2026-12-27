// Small shared helpers.

// Shown in the parent view so a stale cached copy is easy to spot. Bump on every publish, together
// with the ?v= on every script/style tag in index.html and parent.html (forces fresh files on reload).
const APP_VERSION = '2026-12-26.1';

// A browser can keep an old copy of the page (HTML) while loading the newest scripts. The page then
// lacks parts the scripts expect and nothing works (seen on an iPad: no names, dead links). Each
// page carries the version in <html data-version>; on a mismatch a fresh page is fetched, once.
function pageIsStale() {
  if (document.documentElement.dataset.version === APP_VERSION) return false;
  if (location.search.includes('fresh=')) return false; // already tried: don't loop
  location.replace(`${location.pathname}?fresh=${Date.now()}`);
  return true;
}

function el(id) {
  return document.getElementById(id);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[randomInt(0, arr.length - 1)];
}

function formatNumberNL(n) {
  return n.toLocaleString('nl-NL');
}

// Typed text as it is compared: no spaces around it, one way of storing é (NFC), and a straight or
// curly apostrophe as the same sign. Accents, trema's, hyphens and apostrophes stay: they are
// part of the spelling.
function normalizeAnswer(text) {
  return String(text).trim().normalize('NFC').replace(/[\u2018\u2019\u02BC\u0060\u00B4]/g, "'");
}

// Capitals only count when the exercise is about them.
function answerMatches(typed, correct, caseSensitive = false) {
  const a = normalizeAnswer(typed);
  const b = normalizeAnswer(correct);
  return caseSensitive ? a === b : a.toLowerCase() === b.toLowerCase();
}

// What is wrong with the cloud config, or null (null config = sync off, which is fine). The Reken
// App's Firebase project is refused: one wrong paste must not reach the maths data.
function cloudConfigProblem(config) {
  if (!config) return null;
  if (!config.projectId) return 'De cloud-instelling mist een project.';
  const values = Object.values(config).map(String);
  if (values.some((value) => value.toLowerCase().includes('reken-app'))) {
    return 'De cloud-instelling hoort bij de Reken App. Synchroniseren blijft uit.';
  }
  return null;
}
