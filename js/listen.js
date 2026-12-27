// Listening during practice: the 🔊 and 🐢 buttons, and the way out for a child who hears nothing.
// Used by js/app.js. The sound itself is js/speech.js, tested on both iPads in step 3.
//
// An iPad only speaks after a tap, so a dictation starts with the child tapping 🔊; the word, its
// sentence and the word again are queued at once, inside that tap. A page can't know whether the
// volume is on: "Ik hoor niets" turns the exercise into one without sound, which never counts as a
// mistake and doesn't change the level (app.js, concludeExercise).

const NO_SOUND_HELP = 'Hoor je niets? Zet het geluid aan, of tik op "Ik hoor niets".';
const NO_SOUND_SWITCH = 'Geen probleem, dit telt niet als fout. Vul de letters in die missen.';
const NO_VOICE_SWITCH = 'Deze iPad kan geen woorden voorlezen. Daarom vul je de letters in die missen.';

// The voice for dictations: undefined while still looking, then a voice or null (none in Dutch).
// While still looking a dictation is offered: the 🔊 button looks again when it is tapped.
let dictationVoice;

function setUpListening() {
  el('listen-slow-button').addEventListener('click', () => playExercise(SLOW_SPEECH_RATE));
  el('no-sound-button').addEventListener('click', () => switchToSilent());
  ['listen-slow-button', 'no-sound-button'].forEach((id) => keepFocusOnTap(el(id)));
  whenVoicesKnown((voice) => {
    dictationVoice = voice;
    // A dictation already on screen while the iPad was still looking, and no Dutch voice after all:
    // the same word with the gap, or the child would have no sound and no way out.
    if (!canDictate()) switchToSilent(NO_VOICE_SWITCH);
    updateSpeakButton();
  });
}

function canDictate() {
  return dictationVoice !== null || !!dutchVoice();
}

// An exercise that needs sound, made without sound when this iPad has no Dutch voice.
function withoutSoundIfNeeded(exercise, skill, tierConfig) {
  if (exercise.mode !== 'dictee' || canDictate()) return exercise;
  return Object.assign(Exercises[skill.exerciseType](tierConfig, skill, { wordId: exercise.wordId, silent: true }),
    { silent: true, silentMessage: NO_VOICE_SWITCH });
}

function hasSound(exercise) {
  return !!exercise && !!exercise.speechParts && !exercise.silent;
}

// 🔊 (normal speed) or 🐢. Problems with the sound are a reason to offer the way out, never a mistake.
function playExercise(rate = SPEECH_RATE) {
  if (!hasSound(currentExercise)) return;
  speakParts(currentExercise.speechParts, {
    rate,
    onProblem: () => {
      const feedback = el('feedback');
      if (feedback.textContent || session.awaitingNext) return; // a hint or the answer is showing
      feedback.textContent = NO_SOUND_HELP;
      feedback.className = 'feedback feedback-hint';
      fitSessionToScreen();
    }
  });
}

// "Ik hoor niets": the same word, now with the gap, so the child can go on without sound. As promised,
// a wrong guess before (when nothing could be heard) no longer counts as a mistake.
function switchToSilent(message = NO_SOUND_SWITCH) {
  if (!session || session.awaitingNext || session.pendingPick || !hasSound(currentExercise) || currentExercise.mode !== 'dictee') return;
  if (el('answer-area').classList.contains('hidden')) return; // a shown solution: only "Volgende" is left
  stopSpeaking();
  const skill = curriculumById[currentExercise.skillId];
  const silent = Exercises[skill.exerciseType](tierConfigFor(skill, currentExercise.tier), skill, { wordId: currentExercise.wordId, silent: true });
  // What this exercise already was stays: when it was picked, why, and the answers so far.
  ['pickReason', 'ceilingChange', 'tier', 'answersGiven', 'review'].forEach((key) => { silent[key] = currentExercise[key]; });
  currentExercise = Object.assign(silent, { silent: true });
  session.hintLevel = 0;
  session.hadMistake = false;
  renderPrompt(currentExercise);
  answerBoard.clear();
  el('feedback').textContent = message;
  el('feedback').className = 'feedback feedback-hint';
  updateSpeakButton();
  fitSessionToScreen();
}

// 🐢 and "Ik hoor niets" belong to exercises with sound; 🔊 is shown by app.js (updateSpeakButton).
function updateListenControls() {
  const sound = hasSound(currentExercise) && canDictate();
  el('listen-slow-button').classList.toggle('hidden', !sound);
  el('no-sound-button').classList.toggle('hidden', !sound || currentExercise.mode !== 'dictee' || el('answer-area').classList.contains('hidden'));
}
