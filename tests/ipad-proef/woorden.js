// The words of the iPad test (step 3). They only test sound and writing: they are no school content
// and never count for a level. Our own sentences. Every word (except the half and wrong ones in
// TYPE_TASKS) was looked up on woordenlijst.org on 2026-12-01.

// true: the parent approved everything below on 2026-12-02. Change a word, sentence or sound? Set this
// back to false: until then the test can only be opened on the Mac (ipad_proef_server.py refuses the wifi).
const WORDS_APPROVED = true;

// Listening: written down on paper, the answers are only shown at the end. hart/hard and mei/mij
// sound the same, so only the sentence tells which one it is.
const LISTEN_WORDS = [
  { word: 'hart', sentence: 'Na het rennen klopt mijn hart snel.' },
  { word: 'schip', sentence: 'Het schip vaart langzaam de haven in.' },
  { word: 'mei', sentence: 'Na april komt mei.' },
  { word: 'vuur', sentence: 'Het vuur in de kachel brandt fel.' },
  { word: 'zon', sentence: 'De zon schijnt door het raam.' },
  { word: 'hard', sentence: 'De wind waait vandaag erg hard.' },
  { word: 'nacht', sentence: 'In de nacht is het buiten donker.' },
  { word: 'vis', sentence: 'De vis zwemt in het heldere water.' },
  { word: 'mij', sentence: 'Wil je straks met mij spelen?' },
  { word: 'sneeuw', sentence: 'Vanmorgen lag er sneeuw op de daken.' },
  { word: 'geit', sentence: 'De geit eet gras op de boerderij.' },
  { word: 'nieuw', sentence: 'Dit boek is helemaal nieuw.' }
];

// Single sounds: does the voice say them the way the teacher does?
const SOUNDS = ['m', 's', 'k', 'a', 'aa', 'ui', 'eu', 'ng'];

// The whole exercise, with long sentences on purpose. Other words than above. Only the spelling on
// the tiles has been chosen here; which letters belong together is up to the school (step 4).
const SESSION_WORDS = [
  { word: 'wolk', sentence: 'Boven de hoge berg hangt vandaag een grote witte wolk, maar de rest van de lucht is blauw.', tiles: ['w', 'o', 'l', 'k', 'v', 'a', 'r'] },
  { word: 'touw', sentence: 'Met een lang stuk touw bonden de kinderen hun zelfgemaakte vlot stevig aan de grote boom vast.', tiles: ['t', 'o', 'u', 'w', 'a', 'k', 'd'] },
  { word: 'krant', sentence: 'Elke ochtend leest mijn buurvrouw tijdens het ontbijt rustig de krant aan haar keukentafel.', tiles: ['k', 'r', 'a', 'n', 't', 'd', 'e'] }
];

// "Ik hoor niets", or no Dutch voice: another word, so the dictated word stays hidden.
const SILENT_EXERCISE = {
  word: 'reis', gap: 'r__s', missing: 'ei', sentence: 'In de vakantie maken wij een verre reis.', tiles: ['e', 'i', 'j', 'a']
};

// Writing (adults only: some are wrong on purpose, and a child could remember that).
const TYPE_TASKS = [
  { text: 'verjaa', kind: 'een half woord' },
  { text: 'olifa', kind: 'een half woord' },
  { text: 'treiin', kind: 'expres fout' },
  { text: 'fietz', kind: 'expres fout' },
  { text: 'café', kind: 'met een accent' },
  { text: 'zeeën', kind: 'met een trema' },
  { text: 'ruïne', kind: 'met een trema' },
  { text: "foto's", kind: 'met een apostrof' },
  { text: 'zee-egel', kind: 'met een streepje' }
];
const TILE_TASKS = [
  { text: 'vis', kind: 'een kort woord', tiles: ['v', 'i', 's', 'f', 'z', 'e'] },
  { text: 'lamp', kind: 'een kort woord', tiles: ['l', 'a', 'm', 'p', 'n', 'b', 'o'] }
];
