// The separation test (BACKLOG, "Scheiding"). Both apps run on this one address, in iframes, and
// are used through their own buttons. After every action in one app, everything of the other
// must be exactly the same: its stored data, the data in its open page, its fake cloud and its
// sign-in. Wrong versions on purpose then prove that the test and the lock really notice.

const TEST_PORT = '8770';
const CHILD = 'Testkind'; // the same in both apps, as is the child's id: the hardest case
const CHILD_ID_TIME = 1700000000000;
const WRONG_NAME_KEYS = ['state', 'preCloudBackup', 'cloudLinked', 'cloudSynced', 'cloudBase', 'selftest'];

const reken = { name: 'Reken App', prefix: 'reken-app-', path: 'reken-app', project: 'nep-reken', stateKey: 'reken-app-state-v2' };
const taal = { name: 'Taal App', prefix: 'taal-app-', path: 'taal-app', project: 'nep-taal', stateKey: 'taal-app-state-v1' };

window.fakeCloud = {};
window.testResult = null; // { done, passed, failed: [texts] } for whoever runs this page
let list = null;

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

async function until(what, test) {
  for (let i = 0; i < 200; i++) {
    if (test()) return;
    await sleep(25);
  }
  throw new Error(`te lang gewacht op: ${what}`);
}

function section(title) {
  const results = document.getElementById('results');
  results.appendChild(Object.assign(document.createElement('h2'), { textContent: title }));
  list = results.appendChild(document.createElement('ul'));
}

function check(text, ok) {
  list.appendChild(Object.assign(document.createElement('li'), { textContent: text, className: ok ? 'ok' : 'bad' }));
  if (ok) window.testResult.passed += 1;
  else window.testResult.failed.push(text);
}

// ---- What belongs to an app ----

function storedOf(app) {
  const entries = Object.keys(localStorage).filter((key) => key.startsWith(app.prefix)).sort().map((key) => [key, localStorage.getItem(key)]);
  return JSON.stringify(entries);
}

function stateOf(app) {
  return JSON.parse(localStorage.getItem(app.stateKey));
}

function childOf(app) {
  return Object.values(stateOf(app).profiles).find((profile) => profile.name === CHILD);
}

function cloudOf(app) {
  const project = window.fakeCloud[app.project] || { docs: {}, user: null };
  return JSON.stringify([Object.entries(project.docs).sort(), project.user]);
}

function everythingOf(app) {
  return {
    opslag: storedOf(app),
    'open pagina': JSON.stringify([run(app.frame, 'appState'), run(app.frame, 'activeProfileId'), run(app.frame, 'visibleScreen()')]),
    cloud: cloudOf(app),
    inlogstatus: run(app.frame, 'Cloud.state')
  };
}

// Runs `action` and returns which parts of `app` changed meanwhile.
async function changedParts(app, action) {
  await settle();
  const before = everythingOf(app);
  if (!childOf(app)) throw new Error(`${app.name} heeft geen testkind: zo bewijst de test niets`);
  await action();
  await settle();
  const after = everythingOf(app);
  return Object.keys(before).filter((part) => before[part] !== after[part]);
}

// Runs `action` in `own` and checks that nothing of `other` changed. `ownChanges`: whether
// something of `own` must have changed (otherwise: nothing may have).
async function only(own, other, label, action, ownChanges = true) {
  await settle();
  const ownBefore = storedOf(own) + cloudOf(own);
  const changed = await changedParts(other, action);
  check(`${own.name}, ${label}: niets veranderd in de ${other.name}${changed.length ? ` (WEL: ${changed.join(', ')})` : ''}`, changed.length === 0);
  const ownChanged = ownBefore !== storedOf(own) + cloudOf(own);
  check(`${own.name}, ${label}: de eigen gegevens zijn ${ownChanges ? 'veranderd' : 'gelijk gebleven'}`, ownChanged === ownChanges);
}

// Storage events between pages and the fake cloud's answers arrive a moment later.
async function settle() {
  await sleep(250);
}

// ---- Using the apps ----

// Runs code inside a page, where the apps' own variables can be reached.
function run(frame, code) {
  return frame.contentWindow.eval(code);
}

function el(frame, id) {
  return frame.contentDocument.getElementById(id);
}

// "Kinderen toevoegen of wijzigen". In the Reken App a parent holds that button for 3 seconds (its
// D28, since 2026-12-20) and a tap no longer opens it; the hold ends in showSetup, in both apps.
function openSetup(frame) {
  run(frame, 'showSetup(null)');
}

function shown(frame, id) {
  return !el(frame, id).classList.contains('hidden');
}

async function open(path, page = 'index.html') {
  const frame = document.createElement('iframe');
  const loaded = new Promise((resolve) => { frame.onload = resolve; });
  frame.src = `/${path}/${page}`;
  document.getElementById('pages').appendChild(frame);
  await loaded;
  frame.contentWindow.confirm = () => true;
  await until(`${path}/${page}: cloud.js`, () => frame.contentWindow.Cloud && !['loading', 'linking'].includes(frame.contentWindow.Cloud.state));
  return frame;
}

async function addChild(frame, name = CHILD, time = CHILD_ID_TIME) {
  const page = frame.contentWindow;
  run(frame, 'showProfiles()');
  openSetup(frame);
  el(frame, 'profile-name').value = name;
  el(frame, 'profile-groep').value = '6';
  const realNow = page.Date.now;
  page.Date.now = () => time; // the child's id comes from the clock
  el(frame, 'profile-form').querySelector('button[type=submit]').click();
  page.Date.now = realNow;
  await until('namenscherm', () => shown(frame, 'screen-profiles'));
}

// Made-up exercises, only inside the test page, next to the app's own: so every session has skills
// in two main groups. Their words are letters only: the Taal App's letter keyboard has no digits.
function addTestExercises(frame) {
  run(frame, `
    ['Groep A', 'Groep B'].forEach((category, c) => [1, 2].forEach((n) => CURRICULUM.skills.push({
      id: 'test_' + c + n, name: 'Test ' + c + n, category, domain: 'test', exerciseType: 'test', implemented: true,
      groepen: [1, 8], prerequisites: [], tiers: [{ tier: 1, groep: 3 }, { tier: 2, groep: 6 }]
    })));
    Exercises.test = (tier, skill) => {
      const word = 'test' + [1, 2, 3, 4].map(() => 'abcdefghjkmnprstuvwxz'[randomInt(0, 20)]).join('');
      return { skillId: skill.id, exerciseType: 'test', prompt: 'Typ ' + word, answerFields: [{ key: 'antwoord' }],
        correctAnswer: { antwoord: word }, hintContext: { word } };
    };
    Hints.test = (level, context) => 'Testhint ' + level + ': ' + context.word;
    if (typeof curriculumById !== 'undefined') curriculumById = Object.fromEntries(CURRICULUM.skills.map((s) => [s.id, s]));
  `);
}

// The Taal App: its letter keyboard (decision T5), with the keys of a keyboard attached to the iPad.
// The Reken App: its answer boxes.
function typeAnswer(frame, wrong) {
  if (run(frame, "typeof answerBoard !== 'undefined'")) {
    const answer = Object.values(run(frame, 'currentExercise.correctAnswer'))[0];
    const keys = [...(wrong ? 'fout' : String(answer))];
    run(frame, `answerBoard.clear(); ${JSON.stringify(keys)}.forEach((key) => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })))`);
    el(frame, 'submit-button').click();
    return;
  }
  const values = JSON.parse(run(frame, 'JSON.stringify(currentExercise.helpSumActive ? { antwoord: currentExercise.helpSum.answer } : currentExercise.correctAnswer)'));
  run(frame, 'activeInputs()').forEach((input, i) => {
    const value = values[input.dataset.key];
    input.value = wrong && i === 0 ? String(typeof value === 'number' ? value + 1 : 'fout') : String(value);
  });
  el(frame, 'submit-button').click();
}

// A whole session: one exercise with a mistake first, then right answers, until the summary.
async function practise(app) {
  const { frame } = app;
  run(frame, 'showProfiles()');
  [...el(frame, 'profile-buttons').children].find((button) => button.textContent === CHILD).click();
  el(frame, 'start-button').click();
  let mistake = false;
  for (let step = 0; !shown(frame, 'screen-summary'); step++) {
    if (step > 80) throw new Error(`${app.name}: de sessie komt niet af`);
    await sleep(20);
    if (shown(frame, 'screen-summary')) break;
    if (shown(frame, 'next-button')) {
      el(frame, 'next-button').click();
      continue;
    }
    if (run(frame, 'session.exerciseCount') >= 3) run(frame, 'session.targetMs = 1');
    typeAnswer(frame, !mistake);
    mistake = true;
  }
}

function finishedSessions(app) {
  return stateOf(app).sessions.filter((session) => session.completed && session.exercises.length >= 4).length;
}

async function removeChild(app) {
  const { frame } = app;
  run(frame, 'showProfiles()');
  openSetup(frame);
  [...el(frame, 'setup-list').children].find((item) => item.textContent.startsWith(CHILD)).querySelector('button').click();
  el(frame, 'delete-profile-button').click();
}

// Pastes a backup into the Ouder overzicht; returns the message it shows.
async function restore(app, contents) {
  const page = await open(app.path, 'parent.html');
  el(page, 'backup-text').value = contents;
  el(page, 'paste-restore-button').click();
  await settle();
  const message = el(page, 'backup-message').textContent;
  page.remove();
  return message;
}

async function signIn(app) {
  run(app.frame, 'showProfiles()');
  openSetup(app.frame);
  el(app.frame, 'sync-signin-button').click();
  await until(`${app.name}: ingelogd`, () => run(app.frame, 'Cloud.state') === 'on');
  run(app.frame, 'showProfiles()');
}

async function signOut(app) {
  run(app.frame, 'showProfiles()');
  openSetup(app.frame);
  el(app.frame, 'sync-signout-button').click();
  await until(`${app.name}: uitgelogd`, () => run(app.frame, 'Cloud.state') === 'signedOut');
  run(app.frame, 'showProfiles()');
}

function cloudHasChild(app) {
  const project = window.fakeCloud[app.project];
  return !!project && Object.entries(project.docs).some(([path, data]) => path.includes('/profiles/') && data.name === CHILD);
}

// Practise, remove, restore and refuse the other app's backup, while the other app is open.
async function useAndCheck(own, other, withCloud) {
  const sessionsBefore = finishedSessions(own);
  await only(own, other, 'oefenen', () => practise(own));
  check(`${own.name}: de sessie is bewaard, met sterren en oefendag`,
    finishedSessions(own) === sessionsBefore + 1 && childOf(own).stars > 0 && childOf(own).practiceDays.length === 1);
  if (withCloud) check(`${own.name}: het kind staat in de eigen nepcloud`, cloudHasChild(own));

  const backup = run(own.frame, 'backupFileContents(loadState())');
  const stars = childOf(own).stars;
  await only(own, other, 'kind verwijderen', () => removeChild(own));
  check(`${own.name}: het kind is echt weg`, !childOf(own) && (!withCloud || !cloudHasChild(own)));

  let message = '';
  await only(own, other, 'back-up terugzetten', async () => { message = await restore(own, backup); });
  check(`${own.name}: het kind is terug met dezelfde sterren ("${message}")`,
    message === 'Back-up teruggezet.' && !!childOf(own) && childOf(own).stars === stars && (!withCloud || cloudHasChild(own)));

  const foreign = run(other.frame, 'backupFileContents(loadState())');
  await only(own, other, `back-up van de ${other.name} terugzetten`, async () => { message = await restore(own, foreign); }, false);
  check(`${own.name}: weigert de back-up van de ${other.name} ("${message}")`, message.includes('geen geldige'));
}

// ---- The test ----

async function testAsItIs() {
  section('1. Zoals de apps nu zijn (synchronisatie van de Taal App uit), beide kanten op');
  taal.path = 'taal-app';
  reken.frame = await open(reken.path);
  taal.frame = await open(taal.path);
  addTestExercises(taal.frame);
  await addChild(reken.frame);
  await addChild(taal.frame);
  check('Beide apps hebben een testkind met dezelfde naam en hetzelfde nummer',
    Object.keys(stateOf(reken).profiles).join() === `p${CHILD_ID_TIME}` && Object.keys(stateOf(taal).profiles).join() === `p${CHILD_ID_TIME}`);
  check('Taal App: synchronisatie staat uit', run(taal.frame, 'window.FIREBASE_CONFIG') === null && run(taal.frame, 'Cloud.state') === 'unconfigured');
  const elsewhere = run(taal.frame, "performance.getEntriesByType('resource').map((r) => r.name)")
    .filter((url) => !url.startsWith(`${location.origin}/taal-app/`));
  check(`Taal App: laadt alleen eigen bestanden${elsewhere.length ? ` (WEL: ${elsewhere.join(', ')})` : ''}`, elsewhere.length === 0);
  await useAndCheck(taal, reken, false);
  await useAndCheck(reken, taal, false);
  await only(reken, taal, 'inloggen', () => signIn(reken));
  await only(reken, taal, 'uitloggen', () => signOut(reken));
  taal.frame.remove();
}

async function testWithFakeCloud() {
  section('2. Allebei met een nagemaakte cloud (zoals later in stap 8), beide kanten op');
  taal.path = 'taal-app-cloud';
  taal.frame = await open(taal.path);
  addTestExercises(taal.frame);
  // A fresh practice day for the same checks as in part 1.
  for (const app of [taal, reken]) {
    run(app.frame, "Object.values(appState.profiles).forEach((p) => { p.practiceDays = []; }); saveState(appState)");
  }
  await only(taal, reken, 'inloggen', () => signIn(taal));
  await only(reken, taal, 'inloggen', () => signIn(reken));
  check('Beide apps zijn tegelijk ingelogd', run(taal.frame, 'Cloud.state') === 'on' && run(reken.frame, 'Cloud.state') === 'on');
  await useAndCheck(taal, reken, true);
  await useAndCheck(reken, taal, true);
  await only(taal, reken, 'uitloggen', () => signOut(taal));
  check('Reken App: blijft ingelogd als de Taal App uitlogt', run(reken.frame, 'Cloud.state') === 'on');
  await only(taal, reken, 'opnieuw inloggen', () => signIn(taal));
  await only(reken, taal, 'uitloggen', () => signOut(reken));
  check('Taal App: blijft ingelogd als de Reken App uitlogt', run(taal.frame, 'Cloud.state') === 'on');
  const names = Object.values(run(taal.frame, 'STORAGE_NAMES')).filter((name) => localStorage.getItem(name) === null);
  check(`Alle opslagnamen van de Taal App zijn echt gebruikt, behalve die van de zelfcontrole (niet gebruikt: ${names.join(', ')})`,
    names.join() === 'taal-app-selftest');
  taal.frame.remove();
}

// Adds a child and signs in, in a version that is wrong on purpose (it may refuse either).
async function useWrongVersion(frame) {
  await addChild(frame, 'Verdwaald', CHILD_ID_TIME + 1);
  await run(frame, 'Cloud.signIn()');
  await settle();
}

async function testSelfCheck() {
  section('3. De zelfcontrole van de Taal App, ook met expres foute namen');
  const good = await open('taal-app', 'parent.html');
  const result = run(good, 'runSelfTest()');
  check(`Goede versie: geen problemen${result.problems.length ? ` (WEL: ${result.problems.join('; ')})` : ''}`, result.problems.length === 0);
  addTestExercises(good);
  const withExercises = run(good, 'runSelfTest()');
  check('Met testopdrachten: die worden gecontroleerd, zonder problemen', withExercises.exercises === result.exercises + 4 * 2 * 150 && withExercises.problems.length === 0);
  run(good, "Hints.test = () => 'Een uitleg zonder het antwoord'");
  check('Expres foute opdracht (uitleg zonder antwoord): de zelfcontrole ziet dat', run(good, 'runSelfTest()').problems.length === 8);
  good.remove();

  for (const key of WRONG_NAME_KEYS) {
    const before = storedOf(reken);
    const wrong = await open(`taal-app-fout-${key}`, 'parent.html');
    const problems = run(wrong, 'runSelfTest()').problems.filter((p) => /opslagnaam "reken-app-[a-z0-9-]+" begint niet met "taal-app-"/.test(p));
    check(`Expres foute naam (${key}): de zelfcontrole geeft een fout ("${problems[0] || 'geen fout'}")`, problems.length > 0);
    wrong.remove();
    // Use that name for real: the start screen, a child, and signing in to the (fake) cloud.
    const app = await open(`taal-app-fout-${key}`);
    await useWrongVersion(app);
    app.remove();
    delete window.fakeCloud['nep-fout'];
    check(`Expres foute naam (${key}), kind toevoegen en inloggen: het slot beschermt de rekengegevens`, storedOf(reken) === before);
  }

  const before = storedOf(reken);
  const wrongState = await open('taal-app-fout-state');
  await addChild(wrongState, 'Verdwaald', CHILD_ID_TIME + 1);
  check('Expres foute naam (state), kind toevoegen: geweigerd, met een zichtbare melding', storedOf(reken) === before && shown(wrongState, 'save-warning'));
  wrongState.remove();
}

async function testRekenProject() {
  section('4. Per ongeluk het cloudproject van de Reken App');
  const frame = await open('taal-app-rekenproject');
  await settle();
  check('De Taal App weigert dat project en maakt geen verbinding',
    run(frame, 'Cloud.state') === 'failed' && run(frame, 'Cloud.problem').includes('Reken App') && !window.fakeCloud['reken-app-nep']
    && !run(frame, "performance.getEntriesByType('resource').some((r) => r.name.includes('fake-firebase'))"));
  frame.remove();
  const parent = await open('taal-app-rekenproject', 'parent.html');
  check('De zelfcontrole meldt het ook', run(parent, 'runSelfTest()').problems.some((p) => p.startsWith('Cloud: ')));
  parent.remove();
}

// Really fills this address's storage, down to the last character.
function fillStorage() {
  let text = '';
  for (let size = 4 * 1024 * 1024; size >= 1; size = Math.floor(size / 2)) {
    for (;;) {
      try {
        localStorage.setItem('vulling', text + 'x'.repeat(size));
        text += 'x'.repeat(size);
      } catch (e) {
        break;
      }
    }
  }
}

async function testFullStorage() {
  section('5. De gedeelde opslag is echt vol');
  taal.path = 'taal-app';
  taal.frame = await open(taal.path);
  const taalBefore = storedOf(taal);
  const rekenBefore = storedOf(reken);
  const backup = JSON.parse(run(taal.frame, 'backupFileContents(loadState())'));
  Object.values(backup.state.profiles)[0].extra = 'x'.repeat(5000);
  fillStorage();
  await addChild(taal.frame, 'Tweede testkind', CHILD_ID_TIME + 2);
  check('De Taal App toont een melding als opslaan mislukt', shown(taal.frame, 'save-warning'));
  check('Het nieuwe kind blijft in de open app staan', [...el(taal.frame, 'profile-buttons').children].some((b) => b.textContent === 'Tweede testkind'));
  const message = await restore(taal, JSON.stringify(backup));
  check(`Een back-up terugzetten meldt eerlijk dat het niet lukte ("${message}")`, message.startsWith('Terugzetten lukte niet'));
  check('In geen van beide apps is iets overschreven', storedOf(taal) === taalBefore && storedOf(reken) === rekenBefore);
  localStorage.removeItem('vulling');
  run(taal.frame, 'saveState(appState)');
  check('Is er weer ruimte, dan wordt het kind alsnog bewaard en verdwijnt de melding',
    !shown(taal.frame, 'save-warning') && Object.values(stateOf(taal).profiles).some((p) => p.name === 'Tweede testkind'));
  check('De rekengegevens zijn nog gelijk', storedOf(reken) === rekenBefore);
  taal.frame.remove();
}

// Two versions that do damage: the same comparison as in part 1 and 2 must see it.
async function testNoticesDamage() {
  section('6. Merkt deze test schade echt op?');
  const atStart = Object.keys(localStorage).filter((key) => key.startsWith(reken.prefix)).map((key) => [key, localStorage.getItem(key)]);

  const copy = await open('gewone-kopie');
  const byCopy = await changedParts(reken, () => addChild(copy, 'Verdwaald', CHILD_ID_TIME + 3));
  check(`Een gewone kopie van de Reken App in een andere map verandert de rekengegevens WEL, en de test ziet dat (${byCopy.join(', ')})`,
    byCopy.includes('opslag') && byCopy.includes('open pagina'));
  copy.remove();
  atStart.forEach(([key, value]) => localStorage.setItem(key, value));

  const unlocked = await open('taal-app-zonder-slot');
  const byUnlocked = await changedParts(reken, () => useWrongVersion(unlocked));
  const keys = atStart.filter(([key, value]) => localStorage.getItem(key) !== value).map(([key]) => key);
  check(`Foute namen ZONDER slot veranderen de rekengegevens WEL, en de test ziet dat (${keys.join(', ')})`,
    byUnlocked.includes('opslag') && keys.includes('reken-app-state-v2') && keys.some((key) => key.startsWith('reken-app-cloud-')));
  unlocked.remove();
}

async function runAll() {
  if (location.port !== TEST_PORT || !['localhost', '127.0.0.1'].includes(location.hostname)) {
    throw new Error('deze test wist de opslag en draait daarom alleen op het testadres');
  }
  localStorage.clear();
  await testAsItIs();
  await testWithFakeCloud();
  await testSelfCheck();
  await testRekenProject();
  await testFullStorage();
  const strange = Object.keys(localStorage).filter((key) => !key.startsWith(taal.prefix) && !key.startsWith(reken.prefix));
  check(`Er staat niets onder een andere naam in de opslag${strange.length ? ` (WEL: ${strange.join(', ')})` : ''}`, strange.length === 0);
  await testNoticesDamage();
}

document.getElementById('start').addEventListener('click', async () => {
  document.getElementById('start').disabled = true; // once per page load
  window.testResult = { done: false, passed: 0, failed: [] };
  const summary = document.getElementById('summary');
  summary.textContent = 'Bezig…';
  section('Start');
  try {
    await runAll();
  } catch (e) {
    check(`De test liep vast: ${e.message}`, false);
  }
  document.getElementById('pages').innerHTML = '';
  if (location.port === TEST_PORT) localStorage.clear();
  window.testResult.done = true;
  const { passed, failed } = window.testResult;
  summary.textContent = failed.length ? `✗ ${failed.length} mislukt, ${passed} geslaagd` : `✓ Alle ${passed} controles geslaagd`;
  summary.className = failed.length ? 'bad' : '';
});
