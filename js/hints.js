// Hints per exercise type: (level, hintContext) => text. Level 1 = a first nudge, level 2 = the
// school's rule or memory aid in the school's own words, level 3 = the worked solution.
// Never make up a rule for a word that simply has to be remembered.
const Hints = {};

function getHint(exerciseType, level, hintContext) {
  const fn = Hints[exerciseType];
  if (!fn) return 'Denk rustig na en probeer het nog eens.';
  return fn(level, hintContext);
}

// Words to remember, such as ei or ij (js/exercises/woord.js). There is no rule that says which one:
// the help is to look at the word (school: "de korte ei", "de lange ij"), then a gap that shows the
// rest of the word, and last the word itself. Never a misspelled whole word.
Hints.woord = (level, { mode, word, gapWord, letters, name, names }) => {
  const both = names.join(' en ');
  const sameSound = `${both[0].toUpperCase()}${both.slice(1)} klinken hetzelfde.`;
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
};
