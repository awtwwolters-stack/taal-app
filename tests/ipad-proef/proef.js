// The iPad test of step 3 (BACKLOG). The results are only in this page's memory: nothing is stored or
// sent. Sound, the answer box, the letter keyboard, the tiles and fitting the screen are the app's
// own files; the rules for "goed" are in oordeel.js and the words in woorden.js.

const IOS_VERSIONS = [15, 16, 17, 18, 26, 27];
const AUTO_NEXT_MS = 1500; // as in the app
const MEASURE_DELAY_MS = 1200; // after the keyboard and the last refit (js/screen-fit.js)
const KEYBOARD_MIN_PX = 150; // less hidden than this: the iPad keyboard isn't up
// Two lines, as the longest hints in the app will be.
const HINTS = [
  'Luister nog een keer naar het hele woord en de zin. Kijk daarna rustig naar elke letter die je schreef.',
  'Zeg het woord langzaam voor jezelf. Welke letters heb je al goed, en waar twijfel je nog over?'
];
const SILENT_HINTS = [
  'Lees de zin nog een keer rustig. Kijk daarna goed naar de letters die er al staan.',
  'Zeg het hele woord langzaam voor jezelf. Welke letters missen er in het midden?'
];

const SCREENS = ['menu', 'listen', 'reveal', 'sounds', 'write', 'choose', 'session', 'pause', 'done', 'questions', 'result'];

// `voice`: undefined while looking, then its name, or null when there is no Dutch one.
const results = { voice: undefined, listen: newListen(), sounds: {}, soundStops: {}, speechProblems: [], ways: {} };
WAYS.forEach(({ id }) => { results.ways[id] = emptyWay(); });

let listenAt = 0;
let write = null; // { wayId, at, input, asking }
let session = null; // { wayId, at, silent, tries, input, done, timer, hintShown }
let measureTimer = null;

function newListen() {
  return LISTEN_WORDS.map(() => ({ normal: 0, slow: 0, right: null }));
}

function tasksFor(wayId) {
  return wayId === 'tegels' ? TILE_TASKS : TYPE_TASKS;
}

function showScreen(name) {
  SCREENS.forEach((screen) => el(`screen-${screen}`).classList.toggle('hidden', screen !== name));
  document.body.classList.toggle('in-session', name === 'session' || name === 'pause');
  document.body.classList.toggle('letters', name === 'session' && session.wayId !== 'ipad');
  stopSpeaking();
  window.scrollTo(0, 0);
}

function make(tag, className, text) {
  return Object.assign(document.createElement(tag), { className, textContent: text || '' });
}

function makeButton(className, text, onClick) {
  const button = Object.assign(make('button', className, text), { type: 'button' });
  button.addEventListener('click', onClick);
  return button;
}

// The voice that would be used now: an iPad can list its voices late.
function updateVoice() {
  const voice = dutchVoice();
  results.voice = voice ? `${voice.name} (${voice.lang}, ${voiceQuality(voice)})${isFromNetherlands(voice) ? '' : ' – let op: Vlaams'}` : null;
  el('voice-status').textContent = voice
    ? `Nederlandse stem: ${results.voice}`
    : '⚠️ Geen Nederlandse stem gevonden. Bij de hele opdracht krijg je opdrachten zonder geluid. Luisteren kun je wel proberen.';
}

function noteSpeechProblem(why) {
  results.speechProblems.push(why);
}

// A row with a text and one button per choice { value, label }; the chosen value goes to `answers[key]`.
// `before`: something at the start of the row, such as a 🔊 button.
function choiceRow(text, choices, answers, key, before = null) {
  const row = make('div', 'question');
  if (before) row.appendChild(before);
  row.appendChild(make('span', 'question-text', text));
  const box = row.appendChild(make('span', 'choices'));
  const buttons = choices.map(({ value, label }) => {
    const button = makeButton('choice', label, () => {
      answers[key] = value;
      update();
    });
    box.appendChild(button);
    return { button, value };
  });
  const update = () => buttons.forEach(({ button, value }) => {
    button.classList.toggle('on', answers[key] === value);
    button.setAttribute('aria-pressed', String(answers[key] === value));
  });
  update();
  return row;
}

function renderQuestions(container, questions, answers) {
  container.innerHTML = '';
  questions.forEach((question) => {
    const choices = [{ value: 'ja', label: 'Ja' }, { value: 'nee', label: 'Nee' }];
    if (question.skip) choices.push({ value: 'nvt', label: `N.v.t. (${question.skip})` });
    container.appendChild(choiceRow(question.text, choices, answers, question.id));
  });
}

// ---- 1. Listening ----

function showListen() {
  if (listenAt >= LISTEN_WORDS.length) {
    showReveal();
    return;
  }
  el('listen-progress').textContent = `Woord ${listenAt + 1} van ${LISTEN_WORDS.length}`;
  el('listen-status').textContent = '';
  el('listen-next').disabled = true;
  showScreen('listen');
}

function playListen(speed) {
  const { word, sentence } = LISTEN_WORDS[listenAt];
  const heard = results.listen[listenAt];
  heard[speed] += 1;
  el('listen-status').textContent = `${heard.normal + heard.slow} keer geluisterd`;
  el('listen-next').disabled = false;
  speakParts([word, sentence, word], {
    rate: speed === 'slow' ? SLOW_SPEECH_RATE : SPEECH_RATE,
    onProblem: (why, started) => {
      noteSpeechProblem(why);
      // A real error before anything was heard isn't a time listened. "Didn't start" is too
      // uncertain for that: not every iPad reports the start.
      if (!started && why.startsWith('fout')) heard[speed] -= 1;
      el('listen-status').textContent = `Er was een probleem met het geluid (${why}). Controleer het volume.`;
    }
  });
}

function nextListen() {
  listenAt += 1;
  showListen();
}

function showReveal() {
  const list = el('reveal-list');
  list.innerHTML = '';
  LISTEN_WORDS.forEach(({ word, sentence }, i) => {
    list.appendChild(choiceRow(`${i + 1}. ${word} (${sentence})`,
      [{ value: true, label: 'Goed' }, { value: false, label: 'Fout' }], results.listen[i], 'right'));
  });
  showScreen('reveal');
}

// Straight to the first word: whoever listens next mustn't see the answers.
function restartListen() {
  if (results.listen.some((w) => w.normal + w.slow > 0) && !confirm('Heb je al een foto van de uitslag? Luisteren begint opnieuw en die uitslag wordt gewist.')) return;
  listenAt = 0;
  results.listen = newListen();
  el('device-listener').value = '';
  showListen();
}

// ---- 2. Single sounds ----

function showSounds() {
  const list = el('sounds-list');
  list.innerHTML = '';
  SOUNDS.forEach((sound) => {
    const play = makeButton('choice', '🔊', () => speakParts([sound], { onProblem: noteSpeechProblem }));
    play.setAttribute('aria-label', `Luister naar ${sound}`);
    list.appendChild(choiceRow(sound, [{ value: 'goed', label: 'Klinkt goed' }, { value: 'fout', label: 'Klinkt niet goed' }],
      results.sounds, sound, play));
  });
  showScreen('sounds');
}

// ---- The three ways to write ----

// Every way: { element, value(), clear(), focus() }. `task.tiles`: for the tiles.
function createWay(wayId, task, onEnter) {
  if (wayId === 'tegels') return Object.assign(createLetterTiles(shuffledTiles(task.tiles, task.missing || task.word || task.text)), { focus() {} });
  if (wayId === 'eigen') return Object.assign(createLetterKeyboard({ onEnter }), { focus() {} });
  const input = createAnswerInput();
  let before = '';
  input.addEventListener('input', (e) => {
    const change = textChange(before, input.value, e.inputType);
    before = input.value;
    if (!change) return;
    results.ways.ipad.changes.push(`${change} (${e.inputType || 'onbekend'})`);
    renderChanges();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    onEnter();
  });
  input.addEventListener('focus', keepExerciseInView);
  return { element: input, value: () => input.value, clear: () => { input.value = ''; before = ''; }, focus: () => input.focus() };
}

// Puts the way for this task in `container`. The box and keyboard are made once and stay, so the
// iPad keyboard stays up; only the tiles are new for every word.
function placeWay(container, current, wayId, task, onEnter) {
  if (current && wayId !== 'tegels') {
    current.clear();
    return current;
  }
  const input = createWay(wayId, task, onEnter);
  container.innerHTML = '';
  container.appendChild(input.element);
  return input;
}

// ---- 3. Writing ----

function showWrite(wayId) {
  write = { wayId, at: 0, input: null, asking: false };
  el('write-input').innerHTML = '';
  el('write-ways').innerHTML = '';
  WAYS.forEach(({ id, name }) => {
    const button = el('write-ways').appendChild(makeButton(`choice${id === wayId ? ' on' : ''}`, name, () => showWrite(id)));
    button.setAttribute('aria-pressed', String(id === wayId));
  });
  renderQuestions(el('write-questions'), HELP_QUESTIONS, results.ways[wayId].answers);
  renderChanges();
  // From the first task that isn't right yet.
  const first = tasksFor(wayId).findIndex(({ text }) => results.ways[wayId].tasks[text] !== 'goed');
  write.at = first < 0 ? 0 : first;
  showScreen('write');
  renderWriteTask();
}

function renderWriteTask(message = '') {
  const tasks = tasksFor(write.wayId);
  const task = tasks[write.at];
  const done = tasks.filter(({ text }) => results.ways[write.wayId].tasks[text] === 'goed').length;
  el('write-progress').textContent = `Opdracht ${write.at + 1} van ${tasks.length} (${done} precies goed ontvangen)`;
  const line = el('write-task');
  line.textContent = `${write.wayId === 'tegels' ? 'Maak' : 'Typ precies'} (${task.kind}): `;
  line.appendChild(make('strong', '', task.text));
  if (write.wayId === 'ipad') line.appendChild(document.createTextNode(' Tik daarna op de spatie en op "Controleer".'));
  write.input = placeWay(el('write-input'), write.input, write.wayId, task, checkWriting);
  showWriteFeedback(message, 'feedback-correct');
}

function showWriteFeedback(text, kind) {
  el('write-feedback').textContent = text;
  el('write-feedback').className = text ? `feedback ${kind}` : 'feedback';
  askWhatHappened(false);
}

// First say who changed the text: otherwise a corrected second try would hide what the iPad did.
function askWhatHappened(asking) {
  write.asking = asking;
  el('write-blame').classList.toggle('hidden', !asking);
  el('write-check').classList.toggle('hidden', asking);
}

function checkWriting() {
  if (write.asking) return;
  const task = tasksFor(write.wayId)[write.at];
  const received = normalizeAnswer(write.input.value());
  if (!received) {
    showWriteFeedback('Er staat nog niets.', 'feedback-hint');
  } else if (received === normalizeAnswer(task.text)) {
    finishWriteTask('goed');
  } else {
    showWriteFeedback(`De proef kreeg "${received}" in plaats van "${task.text}". Wat gebeurde er?`, 'feedback-hint');
    askWhatHappened(true);
  }
}

// What the iPad changed once stays wrong, also when the next try is right.
function finishWriteTask(outcome) {
  const tasks = tasksFor(write.wayId);
  const { text } = tasks[write.at];
  const stored = results.ways[write.wayId].tasks;
  if (stored[text] !== 'ipad') stored[text] = outcome;
  if (outcome === 'zelf') {
    renderWriteTask();
    showWriteFeedback('Probeer deze nog een keer.', 'feedback-hint');
    return;
  }
  const last = write.at === tasks.length - 1;
  write.at = last ? 0 : write.at + 1;
  renderWriteTask(`"${text}" is verwerkt. ${last ? 'Dit was de laatste. Vul nu de vragen hieronder in.' : ''}`.trim());
  write.input.focus();
}

function renderChanges() {
  if (!write) return;
  const { changes } = results.ways[write.wayId];
  el('write-changes').innerHTML = '';
  if (!changes.length) return;
  el('write-changes').appendChild(make('p', '', 'De proef zag dat er meer dan één letter tegelijk veranderde:'));
  changes.slice(-5).forEach((change) => el('write-changes').appendChild(make('div', '', change)));
}

function resetWay() {
  if (!confirm('De uitslag van deze manier wissen, ook die van de hele opdracht?')) return;
  results.ways[write.wayId] = emptyWay();
  showWrite(write.wayId);
}

// ---- 4. The whole exercise ----

function showChoose() {
  el('choose-ways').innerHTML = '';
  WAYS.forEach(({ id, name }) => el('choose-ways').appendChild(makeButton('big-button', name, () => startSession(id))));
  showScreen('choose');
}

function startSession(wayId) {
  updateVoice();
  el('answer-fields').innerHTML = '';
  session = { wayId, at: 0, silent: false, tries: 0, input: null, done: false, timer: null, hintShown: false };
  showScreen('session');
  renderExercise(results.voice === null); // no Dutch voice: never a dictation
}

function currentTask() {
  return session.silent ? SILENT_EXERCISE : SESSION_WORDS[session.at];
}

function currentAnswer() {
  return session.silent ? SILENT_EXERCISE.missing : currentTask().word;
}

function withGap(sentence, word, gap) {
  return sentence.replace(word, gap);
}

function renderExercise(silent) {
  clearTimeout(session.timer);
  clearTimeout(measureTimer);
  stopSpeaking();
  Object.assign(session, { silent, tries: 0, done: false, hintShown: false });
  const task = currentTask();
  const prompt = silent
    ? `Welke letters missen? ${withGap(task.sentence, task.word, task.gap)}`
    : `Luister en schrijf het woord: ${withGap(task.sentence, task.word, '____')}`;
  el('exercise-prompt').textContent = prompt;
  el('exercise-prompt').classList.add('long');
  el('speak-button').classList.toggle('hidden', silent);
  el('no-sound-button').classList.toggle('hidden', silent);
  el('progress-fill').style.width = `${(session.at / SESSION_WORDS.length) * 100}%`;
  let message = '';
  if (silent) message = results.voice === null ? 'Deze iPad heeft geen Nederlandse stem. Daarom is dit een opdracht zonder geluid.' : 'Geen probleem, dit telt niet als fout. Hier is een opdracht zonder geluid.';
  showFeedback(message, 'feedback-hint');
  el('answer-area').classList.remove('hidden');
  el('submit-button').classList.remove('hidden');
  el('next-button').classList.add('hidden');
  session.input = placeWay(el('answer-fields'), session.input, session.wayId, task, submitAnswer);
  session.input.focus();
  keepExerciseInView();
}

function showFeedback(text, kind) {
  el('feedback').textContent = text;
  el('feedback').className = text ? `feedback ${kind}` : 'feedback';
  fitSessionToScreen();
}

function playExercise() {
  const { word, sentence } = currentTask();
  speakParts([word, sentence, word], {
    onProblem: (why) => {
      noteSpeechProblem(why);
      if (!session.done && !session.hintShown) showFeedback('Hoor je niets? Tik dan op "Ik hoor niets".', 'feedback-hint');
    }
  });
}

function submitAnswer() {
  if (session.done) return;
  const answer = normalizeAnswer(session.input.value());
  if (!answer) {
    if (!session.hintShown) showFeedback('Vul eerst je antwoord in.', 'feedback-hint');
  } else if (answerMatches(answer, currentAnswer())) {
    session.done = true;
    el('submit-button').classList.add('hidden');
    showFeedback('Goed!', 'feedback-correct');
    session.timer = setTimeout(nextExercise, AUTO_NEXT_MS);
  } else {
    session.tries += 1;
    const hint = (session.silent ? SILENT_HINTS : HINTS)[session.tries - 1];
    if (hint) {
      session.hintShown = true;
      showFeedback(hint, 'feedback-hint');
      session.input.clear();
      measureSoon();
    } else {
      session.done = true;
      showFeedback(`Zo schrijf je het: ${currentTask().word}`, 'feedback-solution');
      el('answer-area').classList.add('hidden');
      el('next-button').classList.remove('hidden');
      fitSessionToScreen();
      return;
    }
  }
  session.input.focus();
}

function nextExercise() {
  clearTimeout(session.timer);
  session.at += 1;
  if (session.at < SESSION_WORDS.length) renderExercise(results.voice === null);
  else showScreen('done');
}

function sessionOnScreen() {
  return !!session && !el('screen-session').classList.contains('hidden');
}

function pauseSession() {
  if (!sessionOnScreen()) return;
  clearTimeout(session.timer);
  if (document.activeElement) document.activeElement.blur();
  showScreen('pause');
}

function resumeSession() {
  showScreen('session');
  if (session.done && el('next-button').classList.contains('hidden')) nextExercise(); // paused during "Goed!"
  else if (!session.done) session.input.focus();
  if (sessionOnScreen()) keepExerciseInView();
  if (session.hintShown) measureSoon();
}

function stopSession() {
  clearTimeout(session.timer);
  clearTimeout(measureTimer);
  showScreen('menu');
}

// The layout with the hint showing, once the keyboard has stopped moving. The iPad keyboard covers
// the page but doesn't change its own size (clientHeight), which also tells how the iPad is held.
function measureSoon() {
  clearTimeout(measureTimer);
  measureTimer = setTimeout(() => {
    if (!sessionOnScreen() || !session.hintShown || session.done) return;
    const measured = measureLayout();
    if (!measured) return;
    const fit = results.ways[session.wayId].fit[measured.orientation];
    fit.measured = worstMeasurement(fit.measured, measured);
  }, MEASURE_DELAY_MS);
}

function measureLayout() {
  const page = document.documentElement;
  const visible = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  // Without the keyboard up, "it fits" would say nothing.
  if (session.wayId === 'ipad' && page.clientHeight - visible < KEYBOARD_MIN_PX) return null;
  const sizes = [...el('screen-session').querySelectorAll('button')]
    .map((button) => button.getBoundingClientRect()).filter((box) => box.width > 0)
    .map((box) => Math.min(box.width, box.height));
  const box = el('screen-session').querySelector('input');
  const measured = {
    orientation: page.clientWidth > page.clientHeight ? 'liggend' : 'staand',
    bottom: Math.round(document.querySelector('.card').getBoundingClientRect().bottom),
    visible: Math.round(visible),
    font: box ? parseFloat(getComputedStyle(box).fontSize) : null,
    button: Math.round(Math.min(...sizes)),
    fit: document.body.style.getPropertyValue('--fit') || '1'
  };
  measured.ok = layoutIsGood(measured);
  return measured;
}

// ---- 5. Questions and the result ----

function showQuestions() {
  renderQuestions(el('stop-questions'), SOUND_STOP_QUESTIONS, results.soundStops);
  const container = el('fit-questions');
  container.innerHTML = '';
  WAYS.forEach(({ id, name }) => ORIENTATIONS.forEach((orientation) => {
    container.appendChild(make('h2', '', `${name}, ${orientation}`));
    renderQuestions(container.appendChild(make('div', '')), fitQuestions(id), results.ways[id].fit[orientation].answers);
  }));
  showScreen('questions');
}

// [{ kind: 'goed' | 'fout' | 'open' | 'info', text }]
function resultLines() {
  const lines = [];
  const add = (kind, text) => lines.push({ kind, text });
  add('info', `${el('device-ipad').value || 'iPad niet gekozen'} · iOS ${el('device-ios').value || 'niet gekozen'} · luisteraar: ${el('device-listener').value || 'niet gekozen'}`);
  add(results.voice === undefined ? 'open' : results.voice ? 'goed' : 'fout', `Nederlandse stem: ${results.voice || 'niet gevonden'}`);

  const right = results.listen.filter((w) => w.right && w.normal + w.slow <= MAX_LISTENS && w.normal + w.slow > 0).length;
  add(listenVerdict(results.listen), `Luisteren: ${right} van ${results.listen.length} goed na hooguit ${MAX_LISTENS} keer luisteren`);
  results.listen.forEach((w, i) => {
    if (w.right !== null && listenVerdict([w]) === 'fout') add('info', `${LISTEN_WORDS[i].word}: ${w.right ? 'goed' : 'fout'}, ${w.normal}× gewoon en ${w.slow}× langzaam`);
  });
  const wrongSounds = SOUNDS.filter((sound) => results.sounds[sound] === 'fout');
  add(soundsVerdict(SOUNDS, results.sounds), `Losse klanken${wrongSounds.length ? `: niet goed bij ${wrongSounds.join(', ')}` : ''}`);
  add(questionsVerdict(SOUND_STOP_QUESTIONS, results.soundStops), `Geluid stopt en "Ik hoor niets"${wrongAnswers(SOUND_STOP_QUESTIONS, results.soundStops)}`);
  if (results.speechProblems.length) add('info', `Geluidsmeldingen: ${results.speechProblems.length}, laatste: ${results.speechProblems.slice(-1)[0]}`);

  WAYS.forEach(({ id, name }) => {
    const way = results.ways[id];
    add(wayVerdict(id, way, tasksFor(id)), name);
    const changed = tasksFor(id).filter(({ text }) => way.tasks[text] === 'ipad').length;
    add(helpVerdict(way, tasksFor(id)), `– geen hulp van de iPad${changed ? `: ${changed}× tekst veranderd` : ''}${way.changes.length ? `: ${way.changes.length}× zelf gezien` : ''}${wrongAnswers(HELP_QUESTIONS, way.answers)}`);
    ORIENTATIONS.forEach((orientation) => {
      const fit = way.fit[orientation];
      const m = fit.measured;
      add(fitVerdict(id, fit), `– ${orientation}${wrongAnswers(fitQuestions(id), fit.answers)} (${m
        ? `onderkant ${m.bottom} van ${m.visible} px, kleinste knop ${m.button} px, ${m.font ? `tekst ${Math.round(m.font)} px, ` : ''}grootte ${m.fit}`
        : 'niet gemeten'})`);
    });
  });
  return lines;
}

function wrongAnswers(questions, answers) {
  const wrong = questions.filter((question) => questionsVerdict([question], answers) === 'fout').map(({ id }) => id);
  return wrong.length ? `: niet goed bij ${wrong.join(', ')}` : '';
}

function showResult() {
  if (results.voice !== undefined) updateVoice();
  const list = el('result-list');
  list.innerHTML = '';
  resultLines().forEach(({ kind, text }) => list.appendChild(make('div', `result-line ${kind}`, text)));
  showScreen('result');
}

function init() {
  el('not-approved').classList.toggle('hidden', WORDS_APPROVED);
  IOS_VERSIONS.forEach((version) => el('device-ios').appendChild(make('option', '', String(version))));
  el('device-ios').appendChild(make('option', '', 'anders'));
  el('go-listen').addEventListener('click', showListen);
  el('go-sounds').addEventListener('click', showSounds);
  el('go-write').addEventListener('click', () => showWrite('ipad'));
  el('go-session').addEventListener('click', showChoose);
  el('go-questions').addEventListener('click', showQuestions);
  el('go-result').addEventListener('click', showResult);
  document.querySelectorAll('.to-menu').forEach((button) => button.addEventListener('click', () => showScreen('menu')));
  el('listen-normal').addEventListener('click', () => playListen('normal'));
  el('listen-slow').addEventListener('click', () => playListen('slow'));
  el('listen-next').addEventListener('click', nextListen);
  el('listen-again').addEventListener('click', restartListen);
  el('listen-new').addEventListener('click', restartListen);
  el('write-check').addEventListener('click', checkWriting);
  el('blame-ipad').addEventListener('click', () => finishWriteTask('ipad'));
  el('blame-self').addEventListener('click', () => finishWriteTask('zelf'));
  el('write-reset').addEventListener('click', resetWay);
  el('speak-button').addEventListener('click', playExercise);
  el('no-sound-button').addEventListener('click', () => renderExercise(true));
  el('submit-button').addEventListener('click', submitAnswer);
  el('skip-button').addEventListener('click', nextExercise);
  el('next-button').addEventListener('click', nextExercise);
  el('stop-button').addEventListener('click', stopSession);
  el('pause-button').addEventListener('click', pauseSession);
  el('resume-button').addEventListener('click', resumeSession);
  el('done-again').addEventListener('click', showChoose);
  el('done-questions').addEventListener('click', showQuestions);
  ['speak-button', 'submit-button', 'no-sound-button', 'skip-button', 'write-check'].forEach((id) => keepFocusOnTap(el(id)));
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseSession(); });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      keepExerciseInView();
      if (session && session.hintShown) measureSoon();
    });
  }
  whenVoicesKnown(() => {
    updateVoice();
    document.querySelectorAll('.needs-voice').forEach((button) => { button.disabled = false; });
  });
}

init();
