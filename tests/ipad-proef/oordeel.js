// The rules that decide what is good enough (the plan for step 3), without anything on screen, so
// they can be checked (controle.js). Every verdict is 'goed', 'fout' or 'open' (not tested yet).

const WAYS = [
  { id: 'ipad', name: 'iPad-toetsenbord' },
  { id: 'eigen', name: 'Eigen toetsenbord' },
  { id: 'tegels', name: 'Lettertegels' }
];
const ORIENTATIONS = ['staand', 'liggend'];
const MAX_LISTENS = 2;
const MIN_FONT_PX = 16; // smaller text in a box makes the iPad zoom in
const MIN_BUTTON_PX = 44;

// `good`: the answer that is fine. `skip`: what "n.v.t." means here (otherwise it can't be chosen).
const HELP_QUESTIONS = [
  { id: 'voorstel', good: 'nee', text: 'Stelde de iPad een woord voor? Kijk in het vak en in de balk boven het toetsenbord.' },
  { id: 'verbetering', good: 'nee', text: 'Verbeterde of veranderde de iPad je tekst?' },
  { id: 'dicteren', good: 'nee', skip: 'geen dicteerknop', text: 'Kon je met de dicteerknop (microfoon) iets invullen?' },
  { id: 'pencil', good: 'nee', skip: 'geen Pencil', text: 'Vulde of verbeterde de iPad iets toen je met de Pencil schreef?' },
  { id: 'los', good: 'nee', skip: 'geen los toetsenbord', text: 'Stelde de iPad iets voor, of verbeterde hij iets, met een los toetsenbord?' }
];
const FIT_QUESTIONS = [
  { id: 'past', good: 'ja', text: 'Paste de hele opdracht met de hint op het scherm, zonder scrollen?' },
  { id: 'knoppen', good: 'ja', text: 'Waren alle knoppen en letters goed te raken?' }
];
const FOCUS_QUESTION = { id: 'focus', good: 'ja', text: 'Bleef het toetsenbord open na 🔊 en na "Controleer"?' };
const SOUND_STOP_QUESTIONS = [
  { id: 'pauze', good: 'ja', text: 'Stopte het geluid meteen bij pauze?' },
  { id: 'volgende', good: 'ja', text: 'Stopte het geluid meteen bij de volgende opdracht?' },
  { id: 'scherm', good: 'ja', text: 'Stopte het geluid meteen bij een ander scherm ("Stop")?' },
  { id: 'app', good: 'ja', text: 'Stopte het geluid meteen bij een andere app?' },
  { id: 'opnieuw', good: 'ja', text: 'Kon je meerdere keren luisteren, steeds met geluid?' },
  { id: 'niets', good: 'ja', text: 'Met het volume uit: gaf "Ik hoor niets" een andere opdracht, zonder het woord te laten zien of een fout te tellen?' }
];

function fitQuestions(wayId) {
  return wayId === 'ipad' ? FIT_QUESTIONS.concat(FOCUS_QUESTION) : FIT_QUESTIONS;
}

// One thing wrong is enough; otherwise everything has to be tested.
function combine(verdicts) {
  if (verdicts.includes('fout')) return 'fout';
  return verdicts.length === 0 || verdicts.includes('open') ? 'open' : 'goed';
}

function questionsVerdict(questions, answers) {
  return combine(questions.map((question) => {
    const answer = answers[question.id];
    if (!answer) return 'open';
    if (answer === 'nvt') return question.skip ? 'goed' : 'open';
    return answer === question.good ? 'goed' : 'fout';
  }));
}

// Per word { normal, slow, right }: how often it was heard at each speed, and whether it was written
// down right (null: not checked yet).
function listenVerdict(words) {
  return combine(words.map(({ normal, slow, right }) => {
    if (right === null || normal + slow === 0) return 'open';
    return right && normal + slow <= MAX_LISTENS ? 'goed' : 'fout';
  }));
}

function soundsVerdict(sounds, answers) {
  return combine(sounds.map((sound) => ({ goed: 'goed', fout: 'fout' }[answers[sound]] || 'open')));
}

function emptyWay() {
  const fit = {};
  ORIENTATIONS.forEach((orientation) => { fit[orientation] = { answers: {}, measured: null }; });
  return { tasks: {}, changes: [], answers: {}, fit };
}

// tasks[text]: 'goed', 'ipad' (the iPad changed it) or 'zelf' (a typing mistake: try again).
// `changes`: what the page saw the iPad do by itself (textChange). Once is enough.
function helpVerdict(way, tasks) {
  return combine([
    ...tasks.map(({ text }) => ({ goed: 'goed', ipad: 'fout' }[way.tasks[text]] || 'open')),
    way.changes.length ? 'fout' : 'goed',
    questionsVerdict(HELP_QUESTIONS, way.answers)
  ]);
}

// What people saw decides; a measurement can only make it worse (not every iPad can be measured).
function fitVerdict(wayId, fit) {
  return combine([questionsVerdict(fitQuestions(wayId), fit.answers), fit.measured && !fit.measured.ok ? 'fout' : 'goed']);
}

function wayVerdict(wayId, way, tasks) {
  return combine([helpVerdict(way, tasks), ...ORIENTATIONS.map((orientation) => fitVerdict(wayId, way.fit[orientation]))]);
}

function layoutIsGood({ bottom, visible, font, button }) {
  return bottom <= visible + 1 && (font === null || font >= MIN_FONT_PX) && button >= MIN_BUTTON_PX;
}

// A layout that didn't fit once stays wrong: a shorter exercise later must not hide it.
function worstMeasurement(old, measured) {
  return old && !old.ok ? old : measured;
}

// Did something else than one key press change the text? Typing adds one letter; a suggestion, a
// correction, dictation or the Pencil changes more at once. Returns 'before → after', or null.
// Fine: deleting, é in place of e, and one accent typed in two steps on a loose keyboard.
function textChange(before, after, inputType = '') {
  const from = [...before.normalize('NFC')];
  const to = [...after.normalize('NFC')];
  while (from.length && to.length && from[0] === to[0]) { from.shift(); to.shift(); }
  while (from.length && to.length && from[from.length - 1] === to[to.length - 1]) { from.pop(); to.pop(); }
  if (/^delete/.test(inputType) || (from.length === 0 && to.length <= 1)) return null;
  const plain = (letter) => letter.normalize('NFD')[0];
  const oneForOne = from.length === 1 && to.length === 1;
  if (oneForOne && (plain(from[0]) === plain(to[0]) || /Composition/.test(inputType))) return null;
  return `"${before}" → "${after}"`;
}
