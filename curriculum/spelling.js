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

CURRICULUM.skills.push({
  id: 'au_ou',
  name: 'Woorden met au of ou',
  category: 'Tweeklanken',
  domain: 'spelling',
  taaljacht: '15',
  description: 'Onthouden of je een woord schrijft met au of met ou.',
  exerciseType: 'woord',
  implemented: true,
  groepen: [5, 6],
  prerequisites: [],
  wordLists: ['au_ou_a', 'au_ou_b'],
  spellings: { au: 'au', ou: 'ou' },
  // See curriculum/woorden-au-ou.js: words that sound the same as a word with the other spelling, and
  // words where au or ou doesn't sound like the au in "blauw".
  notAllowed: {
    words: ['rauw', 'rouw', 'douche', 'route', 'tour', 'cadeau', 'bureau', 'restaurant', 'chauffeur', 'auto',
      'blouse', 'boulevard', 'souvenir'],
    endings: ['heid']
  },
  tiers: [
    { tier: 1, groep: 5, mode: 'aanvullen', wordLists: ['au_ou_a'] },
    { tier: 2, groep: 5, mode: 'dictee', wordLists: ['au_ou_a'] },
    { tier: 3, groep: 6, mode: 'dictee', wordLists: ['au_ou_b'] }
  ]
});

CURRICULUM.skills.push({
  id: 'd_t_eind',
  name: 'd of t aan het eind',
  category: 'Verlengen',
  domain: 'spelling',
  taaljacht: '10a',
  description: 'Het woord langer maken om te horen of het eind een d of een t is.',
  exerciseType: 'woord',
  implemented: true,
  groepen: [5, 6],
  prerequisites: [],
  wordLists: ['d_t_a', 'd_t_b'],
  spellings: { d: 'een d', t: 'een t' },
  position: 'end',
  gap: '_',
  help: 'verlengen',
  // See curriculum/woorden-d-t.js: words that sound the same as a word with the other letter, and endings
  // of verb forms and other categories.
  notAllowed: {
    words: ['hart', 'hard', 'rat', 'rad', 'pad', 'pat', 'wad', 'wat', 'bot', 'bod', 'lood', 'loot', 'raad', 'raat'],
    endings: ['dt', 'cht', 'heid', 'teit']
  },
  tiers: [
    { tier: 1, groep: 5, mode: 'aanvullen', wordLists: ['d_t_a'] },
    { tier: 2, groep: 5, mode: 'dictee', wordLists: ['d_t_a'] },
    { tier: 3, groep: 6, mode: 'dictee', wordLists: ['d_t_b'] }
  ]
});

CURRICULUM.skills.push({
  id: 'ig_lijk',
  name: 'Woorden op -ig of -lijk',
  category: 'Uitgangen',
  domain: 'spelling',
  description: 'Je hoort ug en schrijft -ig. Je hoort luk en schrijft -lijk.',
  exerciseType: 'woord',
  implemented: true,
  groepen: [5, 6],
  prerequisites: [],
  wordLists: ['ig_lijk_a', 'ig_lijk_b'],
  spellings: { ig: '-ig', lijk: '-lijk' },
  question: '-ig of -lijk?',
  position: 'end',
  help: 'klank',
  // How the end sounds: the first one is used in the help, all of them get a tip when written.
  heardAs: { ig: ['ug', 'uch', 'eg'], lijk: ['luk', 'lek', 'luck'] },
  // See curriculum/woorden-ig-lijk.js: words where the end doesn't sound like ug or luk, and numbers.
  notAllowed: {
    words: ['big', 'gelijk', 'rijk', 'lijk', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig',
      'tachtig', 'negentig'],
    endings: ['heid']
  },
  tiers: [
    { tier: 1, groep: 5, mode: 'aanvullen', wordLists: ['ig_lijk_a'] },
    { tier: 2, groep: 5, mode: 'dictee', wordLists: ['ig_lijk_a'] },
    { tier: 3, groep: 6, mode: 'dictee', wordLists: ['ig_lijk_b'] }
  ]
});
