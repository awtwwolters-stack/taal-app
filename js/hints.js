// Hints per exercise type: (level, hintContext) => text. Level 1 = a first nudge, level 2 = the
// school's rule or memory aid in the school's own words, level 3 = the worked solution.
// Never make up a rule for a word that simply has to be remembered. Still empty (step 5).
const Hints = {};

function getHint(exerciseType, level, hintContext) {
  const fn = Hints[exerciseType];
  if (!fn) return 'Denk rustig na en probeer het nog eens.';
  return fn(level, hintContext);
}
