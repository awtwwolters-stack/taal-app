// Hints per exercise type: (level, hintContext) => text. Level 1 = a first nudge, level 2 = the
// school's rule or memory aid in the school's own words, level 3 = the worked solution.
// Never make up a rule for a word that simply has to be remembered.
const Hints = {};

function getHint(exerciseType, level, hintContext) {
  const fn = Hints[exerciseType];
  if (!fn) return 'Denk rustig na en probeer het nog eens.';
  return fn(level, hintContext);
}

const capitalize = (text) => `${text[0].toUpperCase()}${text.slice(1)}`;

// Spelling exercises about one word (js/exercises/woord.js). Which help fits depends on the skill's
// `help`. Never a misspelled whole word: the word's picture has to stay right.
Hints.woord = (level, context) => {
  if (context.help === 'verlengen') return longerWordHint(level, context);
  if (context.help === 'klank') return soundHint(level, context);
  return rememberHint(level, context);
};

// Words to remember, such as ei or ij. There is no rule that says which one: the help is to look at
// the word (school: "de korte ei", "de lange ij"), then a gap that shows the rest of the word, and
// last the word itself.
function rememberHint(level, { mode, word, gapWord, letters, name, names }) {
  const sameSound = `${capitalize(names.join(' en '))} klinken hetzelfde.`;
  if (level === 1) {
    return mode === 'dictee'
      ? `Luister nog eens naar het woord. ${sameSound} Welke hoort bij dit woord?`
      : `${sameSound} Hoe ziet het woord eruit: met ${names.join(' of met ')}?`;
  }
  if (level === 2) {
    return mode === 'dictee'
      ? `Zo ziet het woord eruit: ${gapWord}. Schrijf het hele woord.`
      : `Typ alleen de twee letters die missen in ${gapWord}.`;
  }
  return mode === 'dictee'
    ? `Je schrijft ${word} met ${name}: ${word}.`
    : `Je schrijft ${word} met ${name}. Er mist dus ${letters}.`;
}

// A d or t at the end sounds like a t. Make the word longer (more of them, or "de ..."), then you hear it.
function longerWordHint(level, { mode, word, letters, longer, spellings }) {
  const choices = Object.keys(spellings).join(' of een ');
  if (level === 1) return `Aan het eind hoor je altijd een t, maar het kan ook een d zijn. Maak het woord langer.`;
  if (level === 2) return `Maak het woord langer: ${longer}. Hoor je nu een ${choices}?`;
  return mode === 'dictee'
    ? `${capitalize(longer)}: daar hoor je een ${letters}. Dus je schrijft ${word}.`
    : `${capitalize(longer)}: daar hoor je een ${letters}. Er mist dus een ${letters}.`;
}

// The end of the word tells what to write: "ug" is -ig, "luk" is -lijk.
function soundHint(level, { mode, word, letters, name, heardAs, spellings }) {
  const heard = Object.values(heardAs).map((sounds) => sounds[0]);
  if (level === 1) return `Luister naar het eind van het woord. Klinkt het als ${heard.join(' of als ')}?`;
  if (level === 2) {
    return Object.entries(heardAs)
      .map(([spelling, sounds]) => `Hoor je ${sounds[0]}? Dan schrijf je ${spellings[spelling]}.`).join(' ');
  }
  const rule = `${capitalize(word)} klinkt aan het eind als ${heardAs[letters][0]}, dus je schrijft ${name}`;
  return mode === 'dictee' ? `${rule}: ${word}.` : `${rule}. Er mist dus ${letters}.`;
}
