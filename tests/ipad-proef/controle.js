// Checks the iPad test itself, on this device (also useful on the old iPad): the words, both ways
// to write without the iPad keyboard, and the rules for "goed". It also proves that it notices
// mistakes. Doesn't touch the results and says nothing aloud.

function wordProblems(words) {
  const problems = [];
  const names = words.map(({ word }) => word);
  if (new Set(names).size !== names.length) problems.push('een woord komt dubbel voor');
  words.forEach(({ word, sentence, tiles, gap, missing }) => {
    const found = sentence.toLowerCase().match(/[\p{L}'-]+/gu).filter((part) => part === word).length;
    if (found !== 1) problems.push(`"${word}" staat ${found} keer in de zin in plaats van 1 keer`);
    const hidden = withGap(sentence, word, gap || '____');
    if (hidden.toLowerCase().includes(word)) problems.push(`de zin verraadt "${word}"`);
    if (gap && gap.replace('__', missing) !== word) problems.push(`"${gap}" met "${missing}" wordt niet "${word}"`);
    if (tiles) problems.push(...tileProblems(tiles, missing || word));
  });
  return problems;
}

function tileProblems(tiles, word) {
  const left = tiles.slice();
  const missing = [...word].filter((letter) => {
    const at = left.indexOf(letter);
    if (at >= 0) left.splice(at, 1);
    return at < 0;
  });
  if (missing.length) return [`tegels voor "${word}": ${missing.join(', ')} ontbreekt`];
  for (let i = 0; i < 100; i++) {
    if (shuffledTiles(tiles, word).join('').includes(word)) return [`de tegels laten "${word}" zien`];
  }
  return left.length ? [] : [`tegels voor "${word}": er zijn geen andere letters`];
}

// Presses a button as VoiceOver does (a click without a touch).
function press(element, label) {
  const button = [...element.querySelectorAll('button')].find((b) => b.textContent === label && !b.disabled);
  if (!button) throw new Error(`de knop "${label}" ontbreekt`);
  button.click();
}

function letterInputProblems() {
  const problems = [];
  const keyboard = createLetterKeyboard();
  if (keyboard.element.querySelector('input, textarea, [contenteditable]')) problems.push('het eigen toetsenbord heeft toch een tekstvak');
  TYPE_TASKS.forEach(({ text }) => {
    keyboard.clear();
    [...text].forEach((letter) => press(keyboard.element, letter));
    if (keyboard.value() !== text) problems.push(`eigen toetsenbord: "${text}" wordt "${keyboard.value()}"`);
  });
  keyboard.clear();
  ['⇧', 'A', 'b', 'c', '⌫'].forEach((key) => press(keyboard.element, key));
  if (keyboard.value() !== 'Ab') problems.push(`eigen toetsenbord: hoofdletter en wissen geven "${keyboard.value()}"`);

  // One touch is one letter, although the browser also sends a click after it.
  if (window.PointerEvent) {
    keyboard.clear();
    const key = [...keyboard.element.querySelectorAll('button')].find((b) => b.textContent === 'q');
    key.dispatchEvent(new PointerEvent('pointerdown', { button: 0, cancelable: true }));
    key.dispatchEvent(new MouseEvent('click', { detail: 1 }));
    key.dispatchEvent(new MouseEvent('click', { detail: 0 })); // a browser that doesn't count touches
    if (keyboard.value() !== 'q') problems.push(`eigen toetsenbord: één tik geeft "${keyboard.value()}"`);
  }

  const tiles = createLetterTiles(['s', 'oe', 's', 'p']);
  if (tiles.element.querySelector('input, textarea, [contenteditable]')) problems.push('de lettertegels hebben toch een tekstvak');
  const loose = tiles.element.querySelector('.letter-row');
  ['s', 'oe', 's'].forEach((tile) => press(loose, tile));
  if (tiles.value() !== 'soes') problems.push(`lettertegels: "${tiles.value()}" in plaats van "soes"`);
  press(tiles.element.querySelector('.letter-answer'), 'oe'); // back it goes
  if (tiles.value() !== 'ss') problems.push(`lettertegels: terugleggen geeft "${tiles.value()}"`);
  return problems;
}

function verdictProblems() {
  const problems = [];
  const expect = (what, got, want) => { if (got !== want) problems.push(`oordeel ${what}: "${got}" in plaats van "${want}"`); };
  const heard = (normal, slow, right) => ({ normal, slow, right });
  expect('luisteren, 2 keer', listenVerdict([heard(1, 1, true)]), 'goed');
  expect('luisteren, 3 keer', listenVerdict([heard(1, 2, true)]), 'fout');
  expect('luisteren, één fout', listenVerdict([heard(1, 0, true), heard(1, 0, false)]), 'fout');
  expect('luisteren, niet nagekeken', listenVerdict([heard(1, 0, true), heard(1, 0, null)]), 'open');
  expect('luisteren, niet gehoord', listenVerdict([heard(0, 0, true)]), 'open');
  expect('klanken, één fout', soundsVerdict(['m', 's'], { m: 'goed', s: 'fout' }), 'fout');
  expect('klanken, één open', soundsVerdict(['m', 's'], { m: 'goed' }), 'open');

  // A way that is good in everything; then one thing at a time goes wrong.
  const tasks = [{ text: 'a' }, { text: 'b' }];
  const goodWay = (wayId) => {
    const way = emptyWay();
    way.tasks = { a: 'goed', b: 'goed' };
    HELP_QUESTIONS.forEach((q) => { way.answers[q.id] = q.skip ? 'nvt' : q.good; });
    ORIENTATIONS.forEach((o) => {
      fitQuestions(wayId).forEach((q) => { way.fit[o].answers[q.id] = q.good; });
      way.fit[o].measured = { ok: true };
    });
    return way;
  };
  const after = (change) => {
    const way = goodWay('ipad');
    change(way);
    return wayVerdict('ipad', way, tasks);
  };
  expect('alles goed', after(() => {}), 'goed');
  HELP_QUESTIONS.forEach((q) => expect(`één keer "${q.id}"`, after((way) => { way.answers[q.id] = 'ja'; }), 'fout'));
  expect('n.v.t. waar dat niet kan', after((way) => { way.answers.voorstel = 'nvt'; }), 'open');
  expect('vraag open', after((way) => { delete way.answers.pencil; }), 'open');
  expect('tekst veranderd', after((way) => { way.tasks.b = 'ipad'; }), 'fout');
  expect('typfout', after((way) => { way.tasks.b = 'zelf'; }), 'open');
  expect('verandering gezien', after((way) => { way.changes.push('x'); }), 'fout');
  expect('toetsenbord dicht', after((way) => { way.fit.staand.answers.focus = 'nee'; }), 'fout');
  expect('past liggend niet', after((way) => { way.fit.liggend.measured = { ok: false }; }), 'fout');
  expect('niet gemeten', after((way) => { way.fit.liggend.measured = null; }), 'goed');
  expect('liggend open', after((way) => { way.fit.liggend.answers = {}; }), 'open');

  const bad = { ok: false };
  expect('eerst niet passend, daarna wel', worstMeasurement(bad, { ok: true }), bad);
  expect('eerst passend, daarna niet', worstMeasurement({ ok: true }, bad), bad);

  const layout = { bottom: 300, visible: 330, font: 16, button: 44 };
  expect('lay-out', layoutIsGood(layout), true);
  expect('lay-out te hoog', layoutIsGood(Object.assign({}, layout, { bottom: 340 })), false);
  expect('kleine letters', layoutIsGood(Object.assign({}, layout, { font: 15 })), false);
  expect('kleine knop', layoutIsGood(Object.assign({}, layout, { button: 43 })), false);

  [['tre', 'trei', 'insertText'], ['trei', 'tre', 'deleteContentBackward'], ['trein', '', 'deleteByCut'], ['cafe', 'café', 'insertText'],
    ['caf´', 'café', 'insertFromComposition'], ['tein', 'trein', 'insertText'], ['a', 'a', 'insertText']]
    .forEach(([from, to, type]) => expect(`gewoon typen ${from} → ${to}`, textChange(from, to, type), null));
  [['verjaa', 'verjaardag ', 'insertText'], ['treiin', 'trein', 'insertReplacementText'], ['', 'trein', 'insertText'],
    ['fietz', 'fiets', 'insertReplacementText'], ['', 'trein', 'insertFromComposition'], ['trein', 'Trein', 'insertReplacementText']]
    .forEach(([from, to, type]) => { if (!textChange(from, to, type)) problems.push(`hulp van de iPad niet gezien: ${from} → ${to}`); });
  return problems;
}

// Deliberate mistakes: each has to be noticed.
function missedMistakes() {
  const ok = { word: 'vis', sentence: 'De vis zwemt.', tiles: ['v', 'i', 's', 'x'] };
  const mistakes = {
    'woord niet in de zin': [{ word: 'vis', sentence: 'De hond zwemt.' }],
    'woord twee keer in de zin': [{ word: 'vis', sentence: 'De vis ziet een vis.' }],
    'dubbel woord': [ok, ok],
    'letter mist bij de tegels': [Object.assign({}, ok, { tiles: ['v', 'i', 'x'] })],
    'gat klopt niet': [{ word: 'reis', gap: 'r__s', missing: 'ij', sentence: 'Een verre reis.' }]
  };
  const missed = Object.keys(mistakes).filter((name) => wordProblems(mistakes[name]).length === 0);
  if (wordProblems([ok]).length) missed.push('vals alarm bij een goed woord');
  return missed.map((name) => `de controle mist: ${name}`);
}

function checkProef() {
  const problems = [
    ...wordProblems(LISTEN_WORDS.concat(SESSION_WORDS, SILENT_EXERCISE)),
    ...TILE_TASKS.flatMap(({ tiles, text }) => tileProblems(tiles, text)),
    ...missedMistakes()
  ];
  [letterInputProblems, verdictProblems].forEach((part) => {
    try {
      problems.push(...part());
    } catch (e) {
      problems.push(`de controle liep vast: ${e.message}`);
    }
  });
  return problems;
}

el('check-button').addEventListener('click', () => {
  const problems = checkProef();
  el('check-result').textContent = problems.length
    ? `✗ ${problems.length} gevonden (maak een foto):\n${problems.join('\n')}`
    : '✓ De proef werkt goed op dit apparaat.';
});
