// Two ways to write a word without the iPad's own keyboard: a letter keyboard and letter tiles.
// There is no text box, so there should be nothing the iPad can suggest, correct, dictate or write
// into with a Pencil. Decision T5: the app uses the keyboard for groep 5 and 6 and will use the tiles
// for groep 3; the iPad test (tests/ipad-proef) uses both.
//
// Both return { element, value(), clear() }. The sizes follow --fit, but a key never gets smaller
// than 44px (style.css, "Letter keyboard and tiles").

// The letters as on a Dutch iPad, and a row with the spelling signs that count (js/utils.js).
const LETTER_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', "éèêëïöüáó-'"];
const LETTER_MAX_LENGTH = 30;
const CLICK_AFTER_TOUCH_MS = 1000;

// Reacts when it is touched, not when it is let go: with two quick thumbs a click can get lost.
// A click without a touch (detail 0) comes from VoiceOver or a keyboard. Not every browser is sure
// to give that number, so a click right after a touch never counts.
function letterButton(label, className, name, onPress) {
  const button = Object.assign(document.createElement('button'), { type: 'button', className, textContent: label, tabIndex: -1 });
  if (name) button.setAttribute('aria-label', name);
  keepFocusOnTap(button);
  let touchedAt = -Infinity;
  button.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    touchedAt = Date.now();
    if (e.button === 0) onPress();
  });
  button.addEventListener('click', (e) => { if (e.detail === 0 && Date.now() - touchedAt > CLICK_AFTER_TOUCH_MS) onPress(); });
  return button;
}

function letterAnswerLine() {
  const line = Object.assign(document.createElement('div'), { className: 'letter-answer' });
  line.setAttribute('role', 'status'); // VoiceOver reads what was written
  line.setAttribute('aria-label', 'Jouw antwoord');
  return line;
}

// A keyboard attached to the iPad works too: its letters arrive one by one, without a text box.
// `onEnter`: its Enter key. `locked()`: true while nothing may be typed (the answer was right and
// the next exercise is coming).
function createLetterKeyboard({ onEnter = null, locked = () => false } = {}) {
  const element = Object.assign(document.createElement('div'), { className: 'letter-input' });
  const line = element.appendChild(letterAnswerLine());
  const letterKeys = [];
  let text = '';
  let capital = false; // ⇧: only the next letter

  const show = () => {
    line.textContent = text;
    letterKeys.forEach(({ button, letter }) => { button.textContent = capital ? letter.toUpperCase() : letter; });
    shiftKey.classList.toggle('on', capital);
    shiftKey.setAttribute('aria-pressed', String(capital));
  };
  const add = (letter) => {
    if (locked()) return;
    if (text.length < LETTER_MAX_LENGTH) text += capital ? letter.toUpperCase() : letter;
    capital = false;
    show();
  };
  const removeLast = () => {
    if (locked()) return;
    text = text.slice(0, -1);
    show();
  };
  const shiftKey = letterButton('⇧', 'letter-key wide', 'Hoofdletter', () => { capital = !capital; show(); });
  const removeKey = letterButton('⌫', 'letter-key wide', 'Wis de laatste letter', removeLast);

  LETTER_ROWS.forEach((letters, i) => {
    const row = element.appendChild(Object.assign(document.createElement('div'), { className: 'letter-row' }));
    if (i === 2) row.appendChild(shiftKey);
    [...letters].forEach((letter) => {
      const button = row.appendChild(letterButton(letter, 'letter-key', { '-': 'streepje', "'": 'apostrof' }[letter], () => add(letter)));
      letterKeys.push({ button, letter });
    });
    if (i === 2) row.appendChild(removeKey);
  });

  document.addEventListener('keydown', (e) => {
    const onScreen = element.isConnected && element.offsetParent !== null;
    if (!onScreen || !e.key || e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'Enter' && e.target.tagName === 'BUTTON' && !element.contains(e.target)) return; // presses that button
    const letter = e.key.toLowerCase();
    if (e.key === 'Backspace') removeLast();
    else if (e.key === 'Enter' && onEnter) onEnter();
    else if (letter.length === 1 && LETTER_ROWS.some((row) => row.includes(letter))) {
      if (e.key !== letter) capital = true; // Shift on that keyboard
      add(letter);
    } else return;
    e.preventDefault();
  });

  show();
  return { element, value: () => text, clear: () => { text = ''; capital = false; show(); } };
}

// The tiles in another order, in which the word can't be read.
function shuffledTiles(tiles, word) {
  const shuffled = tiles.slice();
  for (let tries = 0; tries < 50; tries++) {
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = randomInt(0, i);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    if (!shuffled.join('').includes(word)) break;
  }
  return shuffled;
}

// Tap a tile to put it in the word; tap it in the word to put it back. A tile can hold more than
// one letter ("oe"): the school decides which letters belong together (step 4).
function createLetterTiles(tiles) {
  const element = Object.assign(document.createElement('div'), { className: 'letter-input' });
  const line = element.appendChild(letterAnswerLine());
  const pool = element.appendChild(Object.assign(document.createElement('div'), { className: 'letter-row' }));
  let chosen = []; // positions in `tiles`, in the order they were tapped

  const show = () => {
    line.innerHTML = '';
    chosen.forEach((tile) => line.appendChild(letterButton(tiles[tile], 'letter-key tile', `${tiles[tile]}, haal weg`, () => {
      chosen = chosen.filter((t) => t !== tile);
      show();
    })));
    pool.innerHTML = '';
    tiles.forEach((label, tile) => {
      const button = pool.appendChild(letterButton(label, 'letter-key tile', null, () => {
        if (!chosen.includes(tile)) chosen.push(tile);
        show();
      }));
      // A used tile keeps its place, so the other tiles don't move under the child's finger.
      button.disabled = chosen.includes(tile);
    });
  };

  show();
  return { element, value: () => chosen.map((tile) => tiles[tile]).join(''), clear: () => { chosen = []; show(); } };
}
