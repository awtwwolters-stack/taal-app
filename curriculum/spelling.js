// Spelling skills: one Taaljacht category is one skill. `category` is the main group, used to spread a
// session over different kinds of words; the child sees it in "Niveau omhoog: ...".
//
// Every level has a `mode` (js/exercises/woord.js) and the word lists it draws from:
// - aanvullen: the word with a gap where the ei or ij goes (tr__n), in its sentence; the child types
//   the missing letters. Works without sound.
// - dictee: listen to the word, its sentence and the word again, then write the whole word.
// `groep` is the school year the level belongs to (js/mastery.js, groepStartTier). The levels are
// stored as numbers: never put a level in between (CLAUDE.md, "Niveaus worden als nummer bewaard").
CURRICULUM.skills.push({
  id: 'ei_ij',
  name: 'Woorden met ei of ij',
  category: 'Tweeklanken',
  domain: 'spelling',
  taaljacht: '9', // the school's category number, for the parent view
  description: 'Onthouden of je een woord schrijft met de korte ei of de lange ij.',
  exerciseType: 'woord',
  implemented: true,
  groepen: [5, 6],
  prerequisites: [],
  // Every word of the skill, also for words to practise again that come from another level.
  wordLists: ['ei_ij_a', 'ei_ij_b'],
  // Each kind of letters this skill is about, with how school names it.
  spellings: { ei: 'de korte ei', ij: 'de lange ij' },
  // Refused by the self-check (js/selftest.js), see curriculum/woorden-ei-ij.js: words that sound the
  // same as a word with the other spelling, and endings that belong to another category.
  notAllowed: {
    words: ['eis', 'ijs', 'peil', 'pijl', 'wei', 'wij', 'zei', 'zij', 'mei', 'mij', 'hei', 'hij', 'brei', 'brij',
      'steil', 'stijl', 'leiden', 'lijden', 'reizen', 'rijzen', 'zeil', 'veil', 'vijl', 'weiden', 'wijden',
      'meiden', 'mijden', 'rei', 'rij', 'rijst', 'reist'],
    endings: ['lijk', 'heid']
  },
  tiers: [
    { tier: 1, groep: 5, mode: 'aanvullen', wordLists: ['ei_ij_a'] },
    { tier: 2, groep: 5, mode: 'dictee', wordLists: ['ei_ij_a'] },
    { tier: 3, groep: 6, mode: 'dictee', wordLists: ['ei_ij_b'] }
  ]
});
