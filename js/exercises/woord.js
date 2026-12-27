// Spelling exercises about one word (curriculum/spelling.js), in two modes:
// - aanvullen: the word with a gap where the tricky letters go, in its sentence. Works without sound,
//   so it also replaces a dictation when the iPad can't speak or the child hears nothing.
// - dictee: the iPad says the word, its sentence and the word again; the child writes the whole word.
// The whole word is never shown before the child has written it (TAAL-APP-OPZET, chapter 7).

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
// they appear exactly once (the self-check refuses other words).
function trickyPart(skill, word) {
  const found = [];
  Object.keys(skill.spellings).forEach((letters) => {
    for (let at = word.indexOf(letters); at >= 0; at = word.indexOf(letters, at + 1)) found.push({ letters, at });
  });
  return found.length === 1 ? found[0] : null;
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
  const others = Object.keys(skill.spellings).filter((letters) => letters !== part.letters);
  const gapWord = entry.word.slice(0, part.at) + WORD_GAP + entry.word.slice(part.at + part.letters.length);
  const choices = Object.keys(skill.spellings).join(' of ');
  const dictation = mode === 'dictee';
  // The child's answer with the other letters in place of the right ones: they heard the word well.
  const swapped = others.map((letters) => (dictation ? entry.word.replace(part.letters, letters) : letters));
  return {
    skillId: skill.id,
    exerciseType: 'woord',
    mode,
    wordId: entry.id,
    wordKey: wordKey(skill, entry),
    repeatKey: wordKey(skill, entry), // one word once per session (app.js, freshExercise)
    prompt: dictation
      ? `Luister en schrijf het woord. ${replaceWholeWord(entry.sentence, entry.word, DICTATION_BLANK)}`
      : `${choices[0].toUpperCase()}${choices.slice(1)}? ${replaceWholeWord(entry.sentence, entry.word, gapWord)}`,
    // Said after a tap on 🔊, all at once (js/speech.js). Hearing the word gives nothing away:
    // ei and ij sound the same.
    speechParts: [entry.word, entry.sentence, entry.word],
    answerFields: [{ key: 'woord' }],
    correctAnswer: { woord: dictation ? entry.word : part.letters },
    hintContext: {
      mode, word: entry.word, gapWord, letters: part.letters,
      name: skill.spellings[part.letters], names: Object.values(skill.spellings)
    },
    mistakeTips: [{
      match: (values) => swapped.some((answer) => answerMatches(values.woord, answer)),
      text: dictation
        ? `Bijna! Je hoort het woord goed. Alleen ${choices} klopt nog niet.`
        : `Niet met ${others.map((letters) => skill.spellings[letters]).join(' of ')}. Weet je nu hoe het moet?`
    }],
    ...(dictation ? {} : { slowAfterMs: GAP_SLOW_AFTER_MS }),
    logPrompt: `${entry.word} (${dictation ? 'luisteren en schrijven' : 'aanvullen'})`
  };
}

Exercises.woord = wordExercise;
