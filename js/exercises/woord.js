// Spelling exercises about one word (curriculum/spelling.js), in two modes:
// - aanvullen: the word with a gap where the tricky letters go, in its sentence. Works without sound,
//   so it also replaces a dictation when the iPad can't speak or the child hears nothing.
// - dictee: the iPad says the word, its sentence and the word again; the child writes the whole word.
// The whole word is never shown before the child has written it (TAAL-APP-OPZET, chapter 7).
//
// What helps differs per skill (`help` in curriculum/spelling.js, hints in js/hints.js):
// - onthouden (default): no rule says which one, the word has to be remembered (ei/ij, au/ou).
// - verlengen: make the word longer to hear the letter (d/t at the end: hond, honden). Each word has
//   its longer form in `longer`.
// - klank: what you hear tells what you write (-ig sounds like "ug", -lijk like "luk"); `heardAs`
//   gives per spelling how it sounds.
// `position: 'end'`: the tricky letters are at the end of the word (d/t, -ig/-lijk), not anywhere.

const WORD_GAP = '__';
const DICTATION_BLANK = '____';
// A gap exercise is a short sentence and two letters: slower than this is right, but not yet fluent.
// A dictation has no limit: listening (and listening again) takes as long as it takes.
const GAP_SLOW_AFTER_MS = 20 * 1000;

function isLetter(ch) {
  return !!ch && ch.toLowerCase() !== ch.toUpperCase();
}

// Where `word` stands in `text` as a whole word (not inside a longer one), ignoring capitals.
function wholeWordPositions(text, word) {
  const lower = text.toLowerCase();
  const positions = [];
  let at = lower.indexOf(word);
  while (at >= 0) {
    if (!isLetter(lower[at - 1]) && !isLetter(lower[at + word.length])) positions.push(at);
    at = lower.indexOf(word, at + 1);
  }
  return positions;
}

function replaceWholeWord(text, word, replacement) {
  const at = wholeWordPositions(text, word)[0];
  return text.slice(0, at) + replacement + text.slice(at + word.length);
}

// The letters this skill is about in `word`, e.g. { letters: 'ei', at: 2 } in "trein". Null unless
// they appear exactly once (the self-check refuses other words). With `position: 'end'` only the end
// of the word counts: the d in "hond", the ig in "aardig".
function trickyPart(skill, word) {
  if (skill.position === 'end') {
    const endings = Object.keys(skill.spellings).filter((letters) => word.length > letters.length && word.endsWith(letters));
    return endings.length === 1 ? { letters: endings[0], at: word.length - endings[0].length } : null;
  }
  const found = [];
  Object.keys(skill.spellings).forEach((letters) => {
    for (let at = word.indexOf(letters); at >= 0; at = word.indexOf(letters, at + 1)) found.push({ letters, at });
  });
  return found.length === 1 ? found[0] : null;
}

// `word` with other letters in place of its tricky part: "hont" for "hond".
function withLetters(word, part, letters) {
  return word.slice(0, part.at) + letters + word.slice(part.at + part.letters.length);
}

// Wrong answers that get a tip of their own, with the tip: the other spelling, and for a `klank`
// skill what the end sounds like ("aardug"). `dictation`: whole words, else just the letters.
function mistakeTipsFor(skill, entry, part, dictation) {
  const help = skill.help || 'onthouden';
  const others = Object.keys(skill.spellings).filter((letters) => letters !== part.letters);
  const choices = Object.keys(skill.spellings).join(' of ');
  const asAnswer = (letters) => (dictation ? withLetters(entry.word, part, letters) : letters);
  const tips = [];
  const swapped = others.map(asAnswer);
  if (help === 'verlengen') {
    const letters = Object.keys(skill.spellings).join(' of een ');
    tips.push({ answers: swapped, text: dictation
      ? `Bijna! Maak het woord langer, dan hoor je of het een ${letters} is.`
      : `Maak het woord langer. Hoor je dan een ${letters}?` });
  } else if (help === 'klank') {
    // "aardug" is how aardig sounds; "aardluk" is not, so that one gets the question what you hear.
    const heard = Object.values(skill.heardAs).map((sounds) => sounds[0]).join(' of ');
    const otherSounds = [].concat(...others.map((letters) => skill.heardAs[letters]));
    tips.push({ answers: swapped.concat(otherSounds.map(asAnswer)),
      text: `Bijna! Luister naar het eind van het woord: hoor je ${heard}?` });
    tips.push({ answers: skill.heardAs[part.letters].map(asAnswer),
      text: 'Zo klinkt het eind, maar zo schrijf je het niet. Weet je hoe het moet?' });
  } else {
    tips.push({ answers: swapped, text: dictation
      ? `Bijna! Je hoort het woord goed. Alleen ${choices} klopt nog niet.`
      : `Niet met ${others.map((letters) => skill.spellings[letters]).join(' of ')}. Weet je nu hoe het moet?` });
  }
  return tips.map(({ answers, text }) => ({
    match: (values) => answers.some((answer) => answerMatches(values.woord, answer)),
    text
  }));
}

function skillWords(skill, listNames = skill.wordLists) {
  return listNames.reduce((all, name) => all.concat(WORD_LISTS[name] || []), []);
}

function skillWord(skill, wordId) {
  return skillWords(skill).find((entry) => entry.id === wordId) || null;
}

// The key a word is known by in the list of words to practise again (js/review-words.js).
function wordKey(skill, entry) {
  return `${skill.id}/${entry.id}`;
}

// `options.wordId`: this word instead of a random one of the level. `options.silent`: a gap
// exercise whatever the level, for when there is no sound.
function wordExercise(tierConfig, skill, options = {}) {
  const entry = options.wordId ? skillWord(skill, options.wordId) : pickRandom(skillWords(skill, tierConfig.wordLists));
  if (!entry) throw new Error(`woord "${options.wordId}" bestaat niet bij ${skill.id}`);
  const mode = options.silent ? 'aanvullen' : tierConfig.mode;
  const part = trickyPart(skill, entry.word);
  const gapWord = withLetters(entry.word, part, skill.gap || WORD_GAP);
  const choices = skill.question || `${Object.keys(skill.spellings).join(' of ')}?`;
  const dictation = mode === 'dictee';
  // "-ig of -lijk?": typing the streepje too is also right (the keyboard has one).
  const withStreepje = skill.spellings[part.letters] === `-${part.letters}`;
  const accepted = dictation ? [entry.word] : [part.letters].concat(withStreepje ? `-${part.letters}` : []);
  return {
    skillId: skill.id,
    exerciseType: 'woord',
    mode,
    wordId: entry.id,
    wordKey: wordKey(skill, entry),
    repeatKey: wordKey(skill, entry), // one word once per session (app.js, freshExercise)
    prompt: dictation
      ? `Luister en schrijf het woord. ${replaceWholeWord(entry.sentence, entry.word, DICTATION_BLANK)}`
      : `${choices[0].toUpperCase()}${choices.slice(1)} ${replaceWholeWord(entry.sentence, entry.word, gapWord)}`,
    // Said after a tap on 🔊, all at once (js/speech.js). Hearing the word gives nothing away:
    // ei and ij sound the same, and so do a d and a t at the end.
    speechParts: [entry.word, entry.sentence, entry.word],
    answerFields: [{ key: 'woord' }],
    correctAnswer: { woord: dictation ? entry.word : part.letters },
    hintContext: {
      help: skill.help || 'onthouden', mode, word: entry.word, gapWord, letters: part.letters, at: part.at,
      name: skill.spellings[part.letters], names: Object.values(skill.spellings),
      longer: entry.longer, heardAs: skill.heardAs, spellings: skill.spellings
    },
    checkAnswer: (values) => accepted.some((answer) => answerMatches(values.woord, answer)),
    mistakeTips: mistakeTipsFor(skill, entry, part, dictation),
    ...(dictation ? {} : { slowAfterMs: GAP_SLOW_AFTER_MS }),
    logPrompt: `${entry.word} (${dictation ? 'luisteren en schrijven' : 'aanvullen'})`
  };
}

Exercises.woord = wordExercise;
