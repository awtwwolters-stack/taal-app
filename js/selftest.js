// Self-check, on this device and in this browser. Run from the Ouder overzicht ("Controleer de app
// op dit apparaat") and before every release. Checks the separation from the Reken App, backups,
// combining iPads (also the words to practise again), the level rules, how answers are compared,
// every word of every word list, and every exercise.

const SELFTEST_EXERCISES_PER_LEVEL = 150;
const SELFTEST_MAX_PROBLEMS_SHOWN = 8;
// Written out here as well, so a changed STORAGE_PREFIX can't approve itself.
const SELFTEST_PREFIX = 'taal-app-';

// Every stored name belongs to this app, and the lock (js/storage.js) refuses any other. The checks
// never read or write under a name of the Reken App: the lock is only asked.
function storageNameProblems() {
  const problems = [];
  const names = Object.values(STORAGE_NAMES).concat(STORAGE_KEY, PRE_CLOUD_BACKUP_KEY);
  names.filter((name) => typeof name !== 'string' || !name.startsWith(SELFTEST_PREFIX))
    .forEach((name) => problems.push(`Scheiding: opslagnaam "${name}" begint niet met "${SELFTEST_PREFIX}"`));
  if (STORAGE_PREFIX !== SELFTEST_PREFIX) problems.push(`Scheiding: het slot laat "${STORAGE_PREFIX}" toe in plaats van "${SELFTEST_PREFIX}"`);
  if (new Set(Object.values(STORAGE_NAMES)).size !== Object.keys(STORAGE_NAMES).length) problems.push('Scheiding: een opslagnaam wordt dubbel gebruikt');
  ['reken-app-state-v2', 'reken-app-cloud-base', 'state', '', undefined, null].forEach((name) => {
    if (!storageNameProblem(name)) problems.push(`Scheiding: het slot laat de opslagnaam "${name}" toe`);
  });
  return [...new Set(problems)];
}

function backupProblems() {
  const problems = [];
  const state = { profiles: { p: { name: 'Test', stars: 3, skills: {} } }, sessions: [], migrations: {} };
  const refused = (contents) => {
    try { parseBackupFile(contents); return false; } catch (e) { return true; }
  };
  if (BACKUP_FORMAT !== 'taal-app-backup') problems.push(`Back-up: het formaat is "${BACKUP_FORMAT}"`);
  try {
    if (!sameData(parseBackupFile(backupFileContents(state)), state)) problems.push('Back-up: terugzetten verandert de gegevens');
  } catch (e) {
    problems.push('Back-up: de eigen back-up wordt geweigerd');
  }
  if (!refused(JSON.stringify({ format: 'reken-app-backup', state }))) problems.push('Back-up: een back-up van de Reken App wordt geaccepteerd');
  if (!refused(JSON.stringify({ state }))) problems.push('Back-up: een bestand zonder formaat wordt geaccepteerd');
  return problems;
}

// The Reken App's project is refused, also when only one field of it was pasted.
function cloudConfigProblems() {
  const problems = [];
  const active = cloudConfigProblem(window.FIREBASE_CONFIG);
  if (active) problems.push(`Cloud: ${active}`);
  if (cloudConfigProblem(null)) problems.push('Cloud: uitstaan wordt als fout gezien');
  if (cloudConfigProblem({ projectId: 'taal-test', authDomain: 'taal-test.example' })) problems.push('Cloud: een eigen project wordt geweigerd');
  if (!cloudConfigProblem({ projectId: 'reken-app-test' })) problems.push('Cloud: het project van de Reken App wordt geaccepteerd');
  if (!cloudConfigProblem({ projectId: 'taal-test', authDomain: 'reken-app-test.example' })) problems.push('Cloud: het inlogadres van de Reken App wordt geaccepteerd');
  return problems;
}

// One-time conversions run once, and never on a new iPad (MIGRATIONS in js/storage.js). The list is
// still empty, so this uses a made-up conversion.
function migrationProblems() {
  const problems = [];
  const conversions = [{ name: 'test', run: (state) => { state.profiles.p.stars += 1; } }];
  const old = { profiles: { p: { stars: 1 } }, sessions: [] };
  migrateState(migrateState(old, conversions), conversions);
  if (old.profiles.p.stars !== 2) problems.push(`Omzetting: wordt ${old.profiles.p.stars - 1} keer gedaan in plaats van 1 keer`);
  const fresh = Object.assign(freshState(conversions), { profiles: { p: { stars: 1 } } });
  migrateState(fresh, conversions);
  if (fresh.profiles.p.stars !== 1) problems.push('Omzetting: een nieuwe iPad zet gegevens nog een keer om');
  if (!MIGRATIONS.every(({ name }) => freshState().migrations[name] === true)) problems.push('Omzetting: een nieuwe iPad begint niet met alles als gedaan');
  return problems;
}

// Combining two iPads' copies of a child (js/storage.js), on a made-up child: one iPad was signed
// out, and the child practised on both.
function syncProblems() {
  const problems = [];
  const fail = (text) => problems.push(`Samenvoegen: ${text}`);
  const at = (day) => new Date(2026, 9, day, 17).getTime();
  const skill = (tier, attempts, practisedAt) => (
    { tier, recentResults: [true], totalAttempts: attempts, lastPracticed: practisedAt, calibrationDone: true, lastTierChange: null });
  const base = {
    name: 'Test', groep: 6, groepSchoolYear: 2026, stars: 100, weekGoal: 2, practiceDays: ['2026-10-16'],
    skills: { a: skill(2, 20, at(16)), b: skill(1, 10, at(16)) },
    world: { items: [{ id: 'x', price: 3, tile: 4 }], figureTiles: { 0: 0 }, storyRead: 3, saveFor: 'z' }
  };
  // iPad A, signed in: 39 stars, a level up in a, something bought.
  const a = copyData(base);
  a.stars = 139;
  a.practiceDays.push('2026-10-21');
  a.skills.a = skill(3, 51, at(21));
  a.world.items.push({ id: 'y', price: 10, tile: 5 });
  // iPad B, signed out with the old copy: 21 stars, a level up in b, something bought and moved.
  const b = copyData(base);
  b.stars = 121;
  b.practiceDays.push('2026-10-22');
  b.skills.b = skill(2, 31, at(22));
  b.world.items[0].tile = 7;
  b.world.items.push({ id: 'x', price: 3, tile: 5 });

  const m = mergeProfile(base, b, a);
  if (m.stars !== 160) fail(`${m.stars} sterren in plaats van 160`);
  if (m.practiceDays.join() !== '2026-10-16,2026-10-21,2026-10-22') fail('oefendagen gaan verloren');
  if (m.skills.a.tier !== 3 || m.skills.a.totalAttempts !== 51) fail('wat op de ene iPad geoefend is gaat verloren');
  if (m.skills.b.tier !== 2 || m.skills.b.totalAttempts !== 31) fail('wat op de andere iPad geoefend is gaat verloren');
  if (m.world.items.map((item) => item.id).join() !== 'x,y,x') fail('gekochte dingen gaan verloren');
  if (m.world.items[0].tile !== 7) fail('een verplaatst ding staat weer op de oude plek');
  if (walletStars(m) !== 160 - 16) fail('de spaarpot klopt niet');
  const other = mergeProfile(base, a, b);
  if (other.stars !== 160 || other.skills.a.tier !== 3 || other.skills.b.tier !== 2 || other.world.items.length !== 3) fail('het maakt uit welke iPad eerst is');
  if (!sameData(mergeProfile(base, m, m), m)) fail('nog een keer samenvoegen verandert iets');
  if (!sameData(mergeProfile(base, base, a), a) || !sameData(mergeProfile(base, b, base), b)) fail('een kant zonder wijzigingen telt toch mee');

  // Both iPads practised the same skill: the latest level, every exercise counted.
  const c = copyData(base);
  c.skills.a = skill(3, 25, at(21));
  const d = copyData(base);
  d.skills.a = skill(1, 28, at(22));
  const both = mergeProfile(base, c, d).skills.a;
  if (both.tier !== 1 || both.totalAttempts !== 33) fail(`dezelfde vaardigheid op twee iPads: niveau ${both.tier}, ${both.totalAttempts} opdrachten`);

  // A restored backup wins whole, even though it has fewer stars.
  const restored = Object.assign(copyData(base), { stars: 50, restoredAt: at(23) });
  if (mergeProfile(base, b, restored).stars !== 50 || mergeProfile(base, restored, a).stars !== 50) fail('een teruggezette back-up wordt weer overschreven');

  // No common start (an iPad's first sign-in): the most stars, per skill the most-practised copy.
  const first = mergeProfile(null, a, b);
  if (first.stars !== 139 || first.skills.a.tier !== 3 || first.skills.b.tier !== 2) fail('de eerste keer inloggen voegt niet goed samen');

  // Coming in while the child practises: the same skill objects, with the new content.
  const target = copyData(base);
  const held = target.skills.a;
  replaceProfileInPlace(target, m);
  if (target.skills.a !== held || held.tier !== 3 || target.stars !== 160) fail('bijwerken tijdens het oefenen vervangt de vaardigheid');
  const state = { profiles: { p: copyData(b) }, sessions: [] };
  applyRemoteChange(state, { kind: 'profile', id: 'p', data: copyData(a), base: copyData(base) });
  if (state.profiles.p.stars !== 160) fail('een wijziging van een andere iPad wordt niet samengevoegd');
  const unchanged = { profiles: { p: copyData(base) }, sessions: [] };
  applyRemoteChange(unchanged, { kind: 'profile', id: 'p', data: copyData(a), base: copyData(base) });
  if (!sameData(unchanged.profiles.p, a)) fail('een iPad zonder eigen wijzigingen neemt de cloud niet over');
  return problems;
}

// The level rules (js/mastery.js), on a made-up skill.
function levelRuleProblems() {
  const problems = [];
  const fail = (text) => problems.push(`Niveauregel: ${text}`);
  const skill = { id: 't', prerequisites: [], tiers: [1, 2, 3, 4].map((tier) => ({ tier, groep: tier + 3 })) };
  const state = (results, tier = 2) => ({ tier, recentResults: results, totalAttempts: 30, lastPracticed: Date.now(), calibrationDone: true, lastTierChange: null, introSeen: true });
  const ofEight = (right) => Array(8).fill(true).fill(false, right);
  if (classifySkill(skill, state(ofEight(5)), {}).bucket !== 'zwak') fail('5 van 8 goed is niet "zwak"');
  if (classifySkill(skill, state(ofEight(6)), {}).bucket === 'zwak') fail('6 van 8 goed is "zwak"');
  if (needsExample(state([true, true, true, true, true, false, false]))) fail('een voorbeeld bij 71% goed');
  const afterSolution = (noDrop) => {
    const s = state(ofEight(8), 3);
    recordAnswer(skill, s, false, 4, false, { solutionShown: true, noDrop });
    return s.tier;
  };
  if (afterSolution(false) !== 2) fail('de uitwerking verlaagt het niveau niet');
  if (afterSolution(true) !== 3) fail('een tweede daling in één sessie gaat toch door');
  const steady = (slow) => {
    const s = state(Array(7).fill(true), 2);
    recordAnswer(skill, s, true, 4, slow);
    return s.tier;
  };
  if (steady(false) !== 3) fail('8 van de 8 vlot goed gaat niet omhoog');
  if (steady(true) !== 2) fail('een traag antwoord telt mee om omhoog te gaan');
  if (groepCeilingTier(skill, 5) !== 3) fail('een kind kan meer dan één groep hoger komen');
  if (DEFAULT_WEEK_GOAL !== 2) fail('het weekdoel begint niet op 2 dagen');
  return problems;
}

// How typed words are compared: spelling signs count, the way they are stored or typed doesn't.
function answerProblems() {
  const same = [['  trein ', 'trein'], ['Trein', 'trein'], ['café', 'café'], ['foto’s', "foto's"]];
  const different = [['cafe', 'café'], ['zeeen', 'zeeën'], ['fotos', "foto's"], ['zeeeend', 'zee-eend'], ['trijn', 'trein'], ['', 'trein']];
  const problems = [];
  same.filter(([typed, word]) => !answerMatches(typed, word)).forEach(([typed, word]) => problems.push(`Antwoord: "${typed}" wordt fout gerekend bij "${word}"`));
  different.filter(([typed, word]) => answerMatches(typed, word)).forEach(([typed, word]) => problems.push(`Antwoord: "${typed}" wordt goed gerekend bij "${word}"`));
  if (answerMatches('nederland', 'Nederland', true)) problems.push('Antwoord: de hoofdletter telt niet als de opdracht daarover gaat');
  return problems;
}

// Reading aloud (js/speech.js), with a made-up voice: nothing is really said.
function speechProblems() {
  if (typeof SpeechSynthesisUtterance === 'undefined') return []; // no reading aloud here (see the device report)
  const problems = [];
  const fail = (text) => problems.push(`Voorlezen: ${text}`);
  const said = [];
  let cancelled = 0;
  const real = speechEngine;
  const fake = (voices) => ({ getVoices: () => voices, speak: (utterance) => said.push(utterance), cancel: () => { cancelled += 1; } });
  try {
    speechEngine = fake([]);
    if (dutchVoice() || !canSpeakDutch()) fail('een lege stemmenlijst geldt als Nederlandse stem, of de 🔊-knop verdwijnt');
    speechEngine = fake([{ lang: 'en-US' }]);
    if (dutchVoice() || canSpeakDutch()) fail('een Engelse stem geldt als Nederlands');
    speechEngine = fake([{ lang: 'nl-BE' }, { lang: 'nl_NL' }]);
    if (dutchVoice().lang !== 'nl_NL') fail('een Vlaamse stem gaat voor een Nederlandse');
    speechEngine = fake([{ lang: 'nl-BE' }]);
    if (!dutchVoice()) fail('een Vlaamse stem wordt niet gebruikt als het de enige is');
    speechEngine = fake([{ lang: 'nl-NL', voiceURI: 'com.apple.voice.compact.nl-NL.Xander' }, { lang: 'nl-BE', voiceURI: 'com.apple.voice.enhanced.nl-BE.Ellen' },
      { lang: 'nl-NL', voiceURI: 'com.apple.voice.enhanced.nl-NL.Xander' }]);
    if (!dutchVoice().voiceURI.includes('enhanced.nl-NL')) fail('de verbeterde Nederlandse stem wordt niet gekozen');
    speechEngine = fake([{ lang: 'nl-NL', voiceURI: 'com.apple.ttsbundle.Xander-compact' }, { lang: 'nl-NL', voiceURI: 'com.apple.ttsbundle.Claire-premium' }]);
    if (!dutchVoice().voiceURI.includes('premium')) fail('een verbeterde stem van iOS 15 wordt niet herkend');
    speechEngine = fake([{ lang: 'nl-NL', voiceURI: 'Xander' }, { lang: 'nl-NL', voiceURI: 'com.apple.voice.enhanced.nl-NL.Xander' }]);
    if (!dutchVoice().voiceURI.includes('enhanced')) fail('een stem van onbekende kwaliteit gaat voor de verbeterde');
    speechEngine = fake([{ lang: 'nl-NL', voiceURI: 'com.apple.voice.compact.nl-NL.Xander' }, { lang: 'nl-NL', voiceURI: 'Xander' }]);
    if (dutchVoice().voiceURI !== 'Xander') fail('de eenvoudige stem gaat voor een andere');
    if (!(SLOW_SPEECH_RATE < SPEECH_RATE)) fail('langzaam luisteren is niet langzamer');
    let settled = 0;
    whenVoicesKnown(() => { settled += 1; }, 0);
    if (settled !== 1) fail('het zoeken naar een stem stopt niet');
    speechEngine = fake([{ lang: 'nl-NL' }]);
    whenVoicesKnown(() => { settled += 1; });
    if (settled !== 2) fail('een Nederlandse stem wordt niet meteen gemeld');
    speechEngine = fake([]); // the made-up voices above can't be given to a real utterance
    let done = 0;
    const troubles = [];
    speakParts(['een', 'twee', 'drie'], { rate: 0.7, onDone: () => { done += 1; }, onProblem: (why) => troubles.push(why) });
    if (said.map((u) => u.text).join() !== 'een,twee,drie') fail('de delen staan niet meteen op volgorde klaar');
    if (!said.every((u) => u.lang === 'nl-NL' && Math.abs(u.rate - 0.7) < 0.01)) fail('de taal of snelheid klopt niet');
    const before = cancelled;
    stopSpeaking();
    said[0].onerror({ error: 'canceled' });
    said[2].onend();
    if (cancelled !== before + 1 || done || troubles.length) fail('stoppen telt als fout of als klaar');
    speakParts(['vier'], { onDone: () => { done += 1; }, onProblem: (why) => troubles.push(why) });
    said[3].onerror({ error: 'audio-busy' });
    said[3].onerror({ error: 'audio-busy' });
    if (troubles.join() !== 'fout: audio-busy') fail('een fout wordt niet gemeld');
    speakParts(['vijf'], { onDone: () => { done += 1; } });
    said[4].onend();
    if (done !== 1) fail('"klaar" wordt niet precies één keer gemeld');
    speechEngine = null;
    speakParts(['zes'], { onProblem: (why) => troubles.push(why) });
    if (troubles.length !== 2) fail('geen voorlezen op dit apparaat wordt niet gemeld');
  } finally {
    stopSpeaking();
    speechEngine = real;
  }
  return problems;
}

// What asks the iPad not to help with the spelling (js/answer-input.js). Whether the iPad listens
// can only be seen on a real one.
function answerInputProblems() {
  const input = createAnswerInput();
  const wanted = { autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false', writingsuggestions: 'false' };
  const problems = Object.entries(wanted).filter(([name, value]) => input.getAttribute(name) !== value)
    .map(([name]) => `Antwoordvak: "${name}" staat niet goed`);
  if (input.type !== 'text' || input.inputMode === 'numeric') problems.push('Antwoordvak: het is geen gewoon tekstvak');
  return problems;
}

// Words to practise again (js/review-words.js) and how two iPads combine them (js/storage.js).
function reviewWordProblems() {
  const problems = [];
  const fail = (text) => problems.push(`Woorden herhalen: ${text}`);
  const at = (minute) => new Date(2026, 11, 26, 17, minute).getTime();
  const child = { reviewWords: {} };
  noteWordResult(child, 's/trein', false, 1, at(0));
  noteWordResult(child, 's/geit', true, 1, at(1));
  if (!child.reviewWords['s/trein'] || child.reviewWords['s/geit']) fail('een fout woord komt niet op de lijst, of een goed woord wel');
  // For a session only words that exist: here a real one, and one that was taken out of the list.
  const skill = CURRICULUM.skills.find((s) => s.wordLists);
  const real = skill && skillWords(skill)[0];
  if (real) {
    const later = { reviewWords: {} };
    noteWordResult(later, `${skill.id}/${real.id}`, false, 1, at(0));
    noteWordResult(later, `${skill.id}/weggehaald-woord`, false, 1, at(1));
    if (reviewWordsForSession(later, [skill.id], 1).length) fail('een woord uit deze sessie komt nog eens als woord van een vorige keer');
    const next = reviewWordsForSession(later, [skill.id], 2);
    if (next.length !== 1 || next[0].wordId !== real.id || reviewWordsForSession(later, ['t'], 2).length) fail('de woorden voor een volgende sessie kloppen niet, of een weggehaald woord komt nog');
  }
  noteWordResult(child, 's/trein', true, 1, at(2));
  if (child.reviewWords['s/trein'].done) fail('één keer goed is al genoeg');
  noteWordResult(child, 's/trein', true, 2, at(3));
  if (!child.reviewWords['s/trein'].done || waitingReviewWords(child).length) fail('twee keer op rij goed haalt het woord niet van de lijst');
  noteWordResult(child, 's/trein', false, 3, at(4));
  if (child.reviewWords['s/trein'].done) fail('een woord dat weer fout gaat, komt niet terug');
  const many = { reviewWords: {} };
  for (let i = 0; i < REVIEW_MAX_WORDS + 5; i++) noteWordResult(many, `s/w${i}`, false, 1, at(i));
  const waiting = waitingReviewWords(many);
  if (waiting.length !== REVIEW_MAX_WORDS || waiting.includes('s/w0') || !waiting.includes(`s/w${REVIEW_MAX_WORDS + 4}`)) fail(`meer dan ${REVIEW_MAX_WORDS} woorden, of de nieuwste gaan eraf`);

  // Two iPads: each adds a word, and one finishes a word the other still has waiting.
  const base = { trein: { at: at(0), streak: 1, session: 1, done: false } };
  const a = Object.assign(copyData(base), { 'geit': { at: at(5), streak: 0, session: 2, done: false } });
  const b = { trein: { at: at(6), streak: 2, session: 3, done: true }, klein: { at: at(7), streak: 0, session: 3, done: false } };
  const m = mergeReviewWords(a, b);
  if (Object.keys(m).sort().join() !== 'geit,klein,trein') fail('een woord van een van de iPads gaat verloren');
  if (!m.trein.done) fail('een woord dat op een andere iPad van de lijst ging, komt terug');
  if (!sameData(mergeReviewWords(b, a), m) || !sameData(mergeReviewWords(m, m), m)) fail('samenvoegen hangt af van de volgorde, of verandert bij herhalen');
  const later = { trein: { at: at(8), streak: 0, session: 4, done: false } };
  if (mergeReviewWords(m, later).trein.done) fail('een woord dat daarna weer fout ging, blijft van de lijst');
  const full = {};
  const other = {};
  for (let i = 0; i < REVIEW_MAX_WORDS; i++) {
    full[`a${i}`] = { at: at(i), streak: 0, session: 1, done: false };
    other[`b${i}`] = { at: at(30 + i), streak: 0, session: 1, done: false };
  }
  const capped = mergeReviewWords(full, other);
  if (Object.keys(capped).length !== REVIEW_MAX_WORDS || !capped.b0) fail(`samen meer dan ${REVIEW_MAX_WORDS} woorden`);
  // Inside a whole child, with the version both iPads started from.
  const childBase = { name: 'Test', stars: 1, reviewWords: base };
  const merged = mergeProfile(childBase, Object.assign(copyData(childBase), { reviewWords: a }), Object.assign(copyData(childBase), { reviewWords: b }));
  if (!sameData(merged.reviewWords, m)) fail('bij het samenvoegen van een kind gaan woorden verloren');
  return problems;
}

// What is wrong with one word of a word skill (curriculum/), or null. `others`: the other words.
function wordEntryProblem(skill, entry) {
  if (!entry || typeof entry.id !== 'string' || !entry.id) return 'een woord zonder id';
  const word = entry.word;
  if (typeof word !== 'string' || !/^[a-zà-ÿ]+$/.test(word)) return `"${word}" is leeg of heeft andere tekens dan kleine letters`;
  const notAllowed = skill.notAllowed || { words: [], endings: [] };
  if (notAllowed.words.includes(word)) return `"${word}" staat bij de woorden die niet mogen (klinkt als een ander woord, of anders dan de regel)`;
  if (notAllowed.endings.some((ending) => word.endsWith(ending))) return `"${word}" hoort bij een andere categorie (uitgang)`;
  const part = trickyPart(skill, word);
  if (!part) {
    return `"${word}" heeft niet precies één keer ${Object.keys(skill.spellings).join(' of ')}${skill.position === 'end' ? ' aan het eind' : ''}`;
  }
  // Making the word longer must let you hear the letter: hond, honden (also bed, bedden; brood, broden).
  if (skill.help === 'verlengen') {
    const longer = entry.longer;
    if (typeof longer !== 'string' || !/^[a-zà-ÿ]+$/.test(longer) || longer === word) return `"${word}" heeft geen goede langere vorm`;
    // The same start, then the first d or t is this one, before an e (once or doubled: bedden).
    const start = Math.max(0, part.at - 2);
    const letters = Object.keys(skill.spellings).join('');
    const heard = new RegExp(`^[^${letters}]*${part.letters}${part.letters}?e`).test(longer.slice(start));
    if (!heard || longer.slice(0, start) !== word.slice(0, start)) {
      return `in "${longer}" hoor je niet de ${part.letters} van "${word}"`;
    }
  }
  const sentence = entry.sentence;
  if (typeof sentence !== 'string' || !/^[A-Z].*[.?!]$/.test(sentence)) return `de zin bij "${word}" begint niet met een hoofdletter of eindigt niet met een leesteken`;
  if (wholeWordPositions(sentence, word).length !== 1) return `"${word}" staat niet precies één keer in de zin`;
  if (sentence.length > 55) return `de zin bij "${word}" is te lang voor het scherm`;
  // The rest of the sentence mustn't show how the word is spelled: "wij" next to "wijk".
  const shows = part.at > 0 ? word.slice(Math.max(0, part.at - 2), part.at + part.letters.length) : word.slice(0, part.letters.length + 1);
  const rest = replaceWholeWord(sentence, word, ' ').toLowerCase();
  if (rest.includes(shows)) return `de zin bij "${word}" laat zien hoe het woord geschreven wordt ("${shows}")`;
  if (entry.longer && wholeWordPositions(sentence, entry.longer).length) return `de zin bij "${word}" bevat de langere vorm "${entry.longer}"`;
  return null;
}

// Per skill: words that must each be refused, as proof that the self-check notices them.
const WRONG_WORDS = {
  ei_ij: [{ id: 'x', word: 'wijsheid', sentence: 'Dat is wijsheid.' }, { id: 'x', word: 'eis', sentence: 'Dat is mijn eis.' },
    { id: 'x', word: 'vrolijk', sentence: 'Ik ben vrolijk.' }, { id: 'x', word: 'wijk', sentence: 'Wij wonen in een wijk.' },
    { id: 'x', word: 'trein', sentence: 'De trein en nog een trein.' }, { id: 'x', word: 'trein', sentence: 'de trein rijdt' },
    { id: 'x', word: 'Trein', sentence: 'De Trein rijdt.' }, { id: 'x', word: 'kat', sentence: 'De kat slaapt.' }],
  au_ou: [{ id: 'x', word: 'rauw', sentence: 'Het vlees is rauw.' }, { id: 'x', word: 'douche', sentence: 'Ik sta onder de douche.' },
    { id: 'x', word: 'blauw', sentence: 'Het blauwe huis is blauw.' }, { id: 'x', word: 'oud', sentence: 'Mijn oude fiets is oud.' }],
  d_t_eind: [{ id: 'x', word: 'hond', longer: 'honten', sentence: 'De hond blaft.' },
    { id: 'x', word: 'hond', sentence: 'De hond blaft.' }, { id: 'x', word: 'hond', longer: 'honden', sentence: 'De honden en de hond.' },
    { id: 'x', word: 'broodt', longer: 'broden', sentence: 'Het broodt is op.' }, { id: 'x', word: 'hart', longer: 'harten', sentence: 'Mijn hart klopt.' },
    { id: 'x', word: 'trein', longer: 'treinen', sentence: 'De trein rijdt.' }, { id: 'x', word: 'kat', longer: 'kat', sentence: 'De kat slaapt.' },
    { id: 'x', word: 'brood', longer: 'kaasbroden', sentence: 'Het brood is op.' }],
  ig_lijk: [{ id: 'x', word: 'twintig', sentence: 'Ik tel tot twintig.' }, { id: 'x', word: 'big', sentence: 'De big is roze.' },
    { id: 'x', word: 'vrolijkheid', sentence: 'Wat een vrolijkheid.' }, { id: 'x', word: 'kijken', sentence: 'We kijken tv.' },
    { id: 'x', word: 'aardig', sentence: 'Hij is aardig en heel aardig.' }, { id: 'x', word: 'lastig', sentence: 'Dit lastige werk is lastig.' }]
};

// Every word of every word skill, in every way it can be asked, and the self-check's own proof that it
// notices a wrong word.
function wordListProblems() {
  const problems = [];
  const wordSkills = CURRICULUM.skills.filter((skill) => skill.implemented && skill.wordLists);
  wordSkills.forEach((skill) => {
    const fail = (text) => problems.push(`${skill.name}: ${text}`);
    skill.wordLists.filter((name) => !WORD_LISTS[name]).forEach((name) => fail(`woordenlijst "${name}" bestaat niet`));
    skill.tiers.forEach((tier) => {
      if (!tier.wordLists.every((name) => skill.wordLists.includes(name))) fail(`niveau ${tier.tier} gebruikt een lijst die niet bij de vaardigheid staat`);
      if (skillWords(skill, tier.wordLists).length < 10) fail(`niveau ${tier.tier} heeft minder dan 10 woorden`);
    });
    const ids = skillWords(skill).map((entry) => entry && entry.id);
    if (new Set(ids).size !== ids.length) fail('een woord-id staat er twee keer in');
    const words = skillWords(skill).map((entry) => entry && entry.word);
    if (new Set(words).size !== words.length) fail('een woord staat er twee keer in');
    skillWords(skill).forEach((entry) => {
      const problem = wordEntryProblem(skill, entry);
      if (problem) {
        fail(problem);
        return;
      }
      // Every level that has this word, and the version without sound.
      const ways = skill.tiers.filter((tier) => tier.wordLists.some((name) => WORD_LISTS[name].includes(entry)))
        .map((tier) => ({ tier, options: { wordId: entry.id } }))
        .concat({ tier: skill.tiers[skill.tiers.length - 1], options: { wordId: entry.id, silent: true } });
      ways.forEach(({ tier, options }) => {
        let exercise;
        try {
          exercise = Exercises[skill.exerciseType](tier, skill, options);
        } catch (e) {
          fail(`"${entry.word}" kan niet gevraagd worden (${e.message})`);
          return;
        }
        const problem = exerciseProblem(exercise, skill)
          || (wholeWordPositions(exercise.prompt, entry.word).length ? 'het woord staat al in de vraag' : null)
          || (exercise.mode === 'aanvullen' && !exercise.prompt.includes(exercise.hintContext.gapWord) ? 'het woord met het gat ontbreekt' : null)
          || wrongAnswersWithoutTip(exercise, skill, entry)
          || (exercise.mode === 'aanvullen' && skill.spellings[exercise.hintContext.letters].startsWith('-')
            && !exercise.checkAnswer({ woord: skill.spellings[exercise.hintContext.letters] })
            ? `"${skill.spellings[exercise.hintContext.letters]}" wordt fout gerekend` : null)
          || (exercise.checkAnswer({ woord: `${exercise.correctAnswer.woord}x` }) ? 'een fout antwoord wordt goed gerekend' : null);
        if (problem) fail(`${problem} bij "${entry.word}" (${exercise.mode})`);
      });
    });
    // The proof: wrong words that must each be refused.
    if (!WRONG_WORDS[skill.id]) fail('de zelfcontrole heeft geen expres foute woorden voor deze vaardigheid');
    (WRONG_WORDS[skill.id] || []).filter((wrong) => !wordEntryProblem(skill, wrong))
      .forEach((wrong) => fail(`de zelfcontrole ziet een fout woord niet: "${wrong.word}" (${wrong.sentence})`));
  });
  return problems;
}

// The answers a child often gives instead (the other spelling, and for a `klank` skill what the end
// sounds like) must each get their tip. Returns a problem, or null.
function wrongAnswersWithoutTip(exercise, skill, entry) {
  const { letters, at } = exercise.hintContext;
  const instead = Object.keys(skill.spellings).filter((l) => l !== letters)
    .concat(skill.help === 'klank' ? [].concat(...Object.values(skill.heardAs)) : []);
  const missing = instead.map((l) => (exercise.mode === 'dictee' ? withLetters(entry.word, { at, letters }, l) : l))
    .filter((answer) => !(exercise.mistakeTips || []).some((tip) => tip.match({ woord: answer })));
  if (missing.length) return `geen tip bij ${missing.join(', ')}`;
  // "Zo klinkt het eind" only for how this word really sounds: not "aardluk" for aardig.
  if (skill.help !== 'klank') return null;
  const soundTip = 'Zo klinkt het eind';
  const wrongSound = [].concat(...Object.keys(skill.heardAs).filter((l) => l !== letters).map((l) => skill.heardAs[l]))
    .map((l) => (exercise.mode === 'dictee' ? withLetters(entry.word, { at, letters }, l) : l))
    .find((answer) => exercise.mistakeTips.some((tip) => tip.text.startsWith(soundTip) && tip.match({ woord: answer })));
  return wrongSound ? `"${wrongSound}" krijgt de tip dat het zo klinkt` : null;
}

// Returns what is wrong with one exercise, or null.
function exerciseProblem(exercise, skill) {
  if (exercise.skillId !== skill.id) return `hoort bij "${exercise.skillId}"`;
  if (!exercise.prompt || typeof exercise.prompt !== 'string') return 'geen vraag';
  if (!exercise.answerFields || exercise.answerFields.length === 0) return 'geen antwoordvak';
  const answers = exercise.answerFields.map((field) => exercise.correctAnswer[field.key]);
  if (!answers.every((answer) => typeof answer === 'string' && answer.trim() !== '')) return `antwoord ontbreekt (${JSON.stringify(exercise.correctAnswer)})`;
  if (exercise.checkAnswer && !exercise.checkAnswer(exercise.correctAnswer)) return 'het goede antwoord wordt fout gerekend';
  const hints = [1, 2, 3].map((level) => getHint(exercise.exerciseType, level, exercise.hintContext));
  for (const [i, hint] of hints.entries()) {
    if (typeof hint !== 'string' || hint.trim() === '') return `hint ${i + 1} ontbreekt`;
    if (/\b(undefined|NaN|null)\b/.test(hint)) return `hint ${i + 1} bevat een fout ("${hint}")`;
  }
  // The last hint is the worked solution: the right answer has to be in it.
  if (!answers.every((answer) => normalizeAnswer(hints[2]).includes(normalizeAnswer(answer)))) return `de uitleg noemt het goede antwoord niet ("${hints[2]}")`;
  if ((exercise.mistakeTips || []).some((tip) => tip.match(exercise.correctAnswer))) return 'een tip past op het goede antwoord';
  return null;
}

function deviceReport() {
  const report = [];
  const dutch = dutchVoice();
  report.push(speechEngine ? `voorlezen: ja${dutch ? ', Nederlandse stem gevonden' : ' (Nederlandse stem nog niet zichtbaar)'}` : 'voorlezen: niet beschikbaar op dit apparaat');
  // Without a Dutch voice a dictation becomes a gap exercise, which never changes a level (js/listen.js).
  if (!speechEngine || !dutch) report.push('dictee: zonder Nederlandse stem worden het invuloefeningen, en dan verandert het niveau van die vaardigheden hier niet');
  report.push(window.visualViewport ? 'passend maken boven het toetsenbord: ja' : 'passend maken boven het toetsenbord: niet beschikbaar');
  let storage = false;
  try { storageWrite(STORAGE_NAMES.selftest, '1'); storageRemove(STORAGE_NAMES.selftest); storage = true; } catch (e) { storage = false; }
  report.push(storage ? 'voortgang bewaren: ja' : 'voortgang bewaren: LUKT NIET (opslag vol, of een privévenster?)');
  report.push(`cloud: ${window.Cloud ? window.Cloud.state + (window.Cloud.problem ? ` (${window.Cloud.problem})` : '') : 'niet geladen'}`);
  return report;
}

// Returns { skills, levels, exercises, problems: ['...'], device: [...] }.
function runSelfTest() {
  const problems = storageNameProblems().concat(backupProblems(), cloudConfigProblems(), migrationProblems(),
    syncProblems(), reviewWordProblems(), levelRuleProblems(), answerProblems(), speechProblems(), answerInputProblems(),
    wordListProblems());
  let levels = 0;
  let exercises = 0;
  const skills = CURRICULUM.skills.filter((s) => s.implemented);
  skills.forEach((skill) => skill.tiers.forEach((tier) => {
    levels += 1;
    let found = null;
    for (let i = 0; i < SELFTEST_EXERCISES_PER_LEVEL && !found; i++) {
      exercises += 1;
      try {
        const exercise = Exercises[skill.exerciseType](tier, skill);
        const problem = exerciseProblem(exercise, skill);
        if (problem) found = `${problem} bij "${exercise.prompt}"`;
      } catch (e) {
        found = `de opdracht kan niet gemaakt worden (${e.message})`;
      }
    }
    if (found) problems.push(`${skill.name}, niveau ${tier.tier}: ${found}`);
  }));
  return { skills: skills.length, levels, exercises, problems, device: deviceReport() };
}

function selfTestSummary(result) {
  const content = result.skills === 0
    ? 'Er zijn nog geen oefeningen om te controleren.'
    : `${result.skills} vaardigheden op ${result.levels} niveaus, ${formatNumberNL(result.exercises)} opdrachten gecontroleerd.`;
  const lines = result.problems.length === 0
    ? [`✓ Alles in orde. ${content}`]
    : [`✗ ${result.problems.length} ${result.problems.length === 1 ? 'probleem' : 'problemen'} gevonden (maak een foto en stuur hem door):`,
      ...result.problems.slice(0, SELFTEST_MAX_PROBLEMS_SHOWN)];
  return lines.concat(result.device.map((line) => `· ${line}`), `· versie ${APP_VERSION}`);
}
