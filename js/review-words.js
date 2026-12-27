// Words to practise again (TAAL-APP-OPZET, chapter 7). A word that wasn't right the first time comes
// back later in the same session, with other words in between, and again in a next session. Right
// twice in a row: it leaves the list. Kept apart from the level: a word just shown and then written
// right proves nothing about the whole category, so these exercises never change a level.
//
// Stored per child as profile.reviewWords = { [wordKey]: { at, streak, session, done } }:
// `at` the moment of the last result, `streak` right in a row since the last mistake, `session` the
// session of that result, `done` it left the list. A word that left stays known for a while, so a
// copy from another iPad can't bring it back (mergeReviewWords in js/storage.js).

// REVIEW_MAX_WORDS and capReviewWords are in js/storage.js: combining two iPads needs them too.
const REVIEW_RIGHT_TO_FINISH = 2;
const REVIEW_KEEP_DONE_DAYS = 60;
// In a session, a word to practise again comes at most this often: every third exercise.
const REVIEW_EVERY_EXERCISES = 3;
// A word got wrong comes back after this many other exercises.
const REVIEW_AGAIN_AFTER = [2, 4];

// After an exercise about a word (js/exercises/woord.js). `firstTry`: right the first time.
function noteWordResult(profile, key, firstTry, sessionId, now = Date.now()) {
  const words = profile.reviewWords || (profile.reviewWords = {});
  const entry = words[key];
  if (!firstTry) {
    words[key] = { at: now, streak: 0, session: sessionId, done: false };
  } else if (entry && !entry.done) {
    const streak = entry.streak + 1;
    words[key] = { at: now, streak, session: sessionId, done: streak >= REVIEW_RIGHT_TO_FINISH };
  }
  pruneReviewWords(words, now);
}

// At most REVIEW_MAX_WORDS waiting, and finished words only for a while.
function pruneReviewWords(words, now = Date.now()) {
  capReviewWords(words);
  Object.keys(words).forEach((key) => {
    if (words[key].done && now - words[key].at > REVIEW_KEEP_DONE_DAYS * 24 * 60 * 60 * 1000) delete words[key];
  });
  return words;
}

// Words of these skills waiting since an earlier session, longest waiting first: [{ skillId, wordId }].
// Only words that still exist: a word the parent took out of a list stays stored, but never comes up.
function reviewWordsForSession(profile, skillIds, sessionId) {
  const words = profile.reviewWords || {};
  return Object.keys(words)
    .filter((key) => !words[key].done && words[key].session !== sessionId && skillIds.includes(key.split('/')[0]))
    .sort((a, b) => words[a].at - words[b].at)
    .map((key) => ({ skillId: key.split('/')[0], wordId: key.split('/').slice(1).join('/') }))
    .filter(({ skillId, wordId }) => {
      const skill = CURRICULUM.skills.find((s) => s.id === skillId);
      return !!skill && !!skill.wordLists && !!skillWord(skill, wordId);
    });
}

// For the parent view: the words this child is practising again.
function waitingReviewWords(profile) {
  const words = (profile && profile.reviewWords) || {};
  return Object.keys(words).filter((key) => !words[key].done).sort((a, b) => words[a].at - words[b].at);
}
