// Words with a d or t at the end (Taaljacht category 10a, BACKLOG "Online gevonden"). At the end
// both sound like a t; making the word longer lets you hear which one it is (`longer`: more of them,
// or the word before a noun: rond, ronde). Chosen for this app and written by it: nothing is taken
// from school books or paid apps. Left out on purpose:
// - verb forms (hij rijdt, het wordt): werkwoordspelling is not in version 1;
// - words that sound the same as a word with the other letter (hart/hard, rat/rad, wat/wad);
// - words ending in -cht, -heid or -teit: other Taaljacht categories;
// - sentences with the longer word, or with the end of the word in another word.
// The parent checks every word, its longer form and sentence before the children practise (step 6).

// Level 1 and 2 (groep 5): short, everyday words.
WORD_LISTS.d_t_a = [
  { id: 'hond', word: 'hond', longer: 'honden', sentence: 'De hond van de buren blaft.' },
  { id: 'hand', word: 'hand', longer: 'handen', sentence: 'Geef me je hand.' },
  { id: 'kind', word: 'kind', longer: 'kinderen', sentence: 'Het kind speelt in de zandbak.' },
  { id: 'bed', word: 'bed', longer: 'bedden', sentence: 'Ik ga vroeg naar bed.' },
  { id: 'paard', word: 'paard', longer: 'paarden', sentence: 'Het paard eet een wortel.' },
  { id: 'brood', word: 'brood', longer: 'broden', sentence: 'Ik smeer jam op mijn brood.' },
  { id: 'hoed', word: 'hoed', longer: 'hoeden', sentence: 'De tovenaar draagt een hoed.' },
  { id: 'bord', word: 'bord', longer: 'borden', sentence: 'Eet je bord maar leeg.' },
  { id: 'land', word: 'land', longer: 'landen', sentence: 'Welk land wil jij bezoeken?' },
  { id: 'tand', word: 'tand', longer: 'tanden', sentence: 'Mijn tand zit los.' },
  { id: 'hoofd', word: 'hoofd', longer: 'hoofden', sentence: 'Ik heb een pet op mijn hoofd.' },
  { id: 'rond', word: 'rond', longer: 'ronde', sentence: 'De bal is rond.' },
  { id: 'kat', word: 'kat', longer: 'katten', sentence: 'De kat slaapt op de bank.' },
  { id: 'pet', word: 'pet', longer: 'petten', sentence: 'Zet je pet op tegen de zon.' },
  { id: 'boot', word: 'boot', longer: 'boten', sentence: 'We varen met een boot.' },
  { id: 'voet', word: 'voet', longer: 'voeten', sentence: 'Ik sta op één voet.' },
  { id: 'kast', word: 'kast', longer: 'kasten', sentence: 'De kast zit vol speelgoed.' },
  { id: 'nest', word: 'nest', longer: 'nesten', sentence: 'Er ligt een ei in het nest.' },
  { id: 'tent', word: 'tent', longer: 'tenten', sentence: 'We slapen in een tent.' },
  { id: 'krant', word: 'krant', longer: 'kranten', sentence: 'Papa leest de krant.' },
  { id: 'groot', word: 'groot', longer: 'grote', sentence: 'Een olifant is groot.' },
  { id: 'wit', word: 'wit', longer: 'witte', sentence: 'De sneeuw is wit.' },
  { id: 'pot', word: 'pot', longer: 'potten', sentence: 'De pot staat op het vuur.' },
  { id: 'heet', word: 'heet', longer: 'hete', sentence: 'Pas op, de soep is heet!' }
];

// Level 3 (groep 6): longer words.
WORD_LISTS.d_t_b = [
  { id: 'avond', word: 'avond', longer: 'avonden', sentence: 'In de avond kijken we tv.' },
  { id: 'vriend', word: 'vriend', longer: 'vrienden', sentence: 'Mijn beste vriend woont naast ons.' },
  { id: 'hemd', word: 'hemd', longer: 'hemden', sentence: 'Hij draagt een wit hemd.' },
  { id: 'eiland', word: 'eiland', longer: 'eilanden', sentence: 'Op het eiland staat een vuurtoren.' },
  { id: 'gezond', word: 'gezond', longer: 'gezonde', sentence: 'Fruit eten is gezond.' },
  { id: 'veld', word: 'veld', longer: 'velden', sentence: 'De koeien staan in het veld.' },
  { id: 'strand', word: 'strand', longer: 'stranden', sentence: 'Op het strand zoeken we schelpen.' },
  { id: 'olifant', word: 'olifant', longer: 'olifanten', sentence: 'De olifant heeft een lange slurf.' },
  { id: 'agent', word: 'agent', longer: 'agenten', sentence: 'De agent regelt het verkeer.' },
  { id: 'raket', word: 'raket', longer: 'raketten', sentence: 'De raket vliegt naar de ruimte.' },
  { id: 'tomaat', word: 'tomaat', longer: 'tomaten', sentence: 'Op de pizza ligt een tomaat.' },
  { id: 'piraat', word: 'piraat', longer: 'piraten', sentence: 'De piraat zoekt naar een schat.' },
  { id: 'soldaat', word: 'soldaat', longer: 'soldaten', sentence: 'De soldaat draagt een helm.' },
  { id: 'pakket', word: 'pakket', longer: 'pakketten', sentence: 'De postbode brengt een pakket.' }
];
