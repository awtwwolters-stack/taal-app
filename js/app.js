// Screen flow and session orchestration, taken over from the Reken App (its D-numbers below) without
// anything about maths. Reads CURRICULUM (curriculum/), uses mastery.js for selection/tracking and
// js/exercises/ + hints.js for content. Keep language parts in their own files: this one is large.

const MAX_HINT_LEVEL = 3;
const MAX_TRIES_FOR_NEW_EXERCISE = 20;
// After a correct answer the praise and star stay visible this long, then the next exercise follows.
const AUTO_NEXT_MS = 1500;
// Time on one exercise counts for at most this long, so walking away doesn't use up the session.
const MAX_COUNTED_MS_PER_EXERCISE = 90 * 1000;
// A category counts as "Sterk" in the summary when at least this share was right the first time.
const SUMMARY_STRONG_RATE = 0.8;
// A session opens with this many exercises from skills the child is good at (among the best few).
const WARM_UP_EXERCISES = 2;
const CONFIDENT_CHOICES = 3;

const PRAISE_FIRST_TRY = ['Goed!', 'Netjes!', 'Yes, die heb je!', 'Knap gedaan!', 'Precies!'];
const PRAISE_WITH_HELP = ['Goed, dat lukte!', 'Mooi, je hebt hem nu!', 'Zo is hij goed!'];
const EXAMPLE_NEW = 'Kijk eerst even mee, zo gaat deze opdracht:';
const EXAMPLE_AGAIN = 'Even samen kijken, zo gaat deze opdracht:';
const EXAMPLE_BUTTON = 'Nu ik!';
const EMPTY_MESSAGE = 'Vul eerst je antwoord in.';
const REPEATED_MESSAGE = 'Dat antwoord had je net ook. Kijk nog eens:';
// Prompts longer than this are sentences and get a smaller font.
const LONG_PROMPT_CHARS = 30;
// Visible height (above the keyboard) up to which a wide screen gets the two-column layout.
const WIDE_SHORT_MAX_HEIGHT = 560;
// The iPad moves the page a moment after the keyboard slides in: check the fit again then.
const REFIT_DELAYS_MS = [350, 800];
// Text shrinks in these steps, down to this share of its normal size, until the card fits.
const FIT_STEP = 0.05;
const MIN_FIT = 0.6;

let appState = null;
let curriculumById = {};
let childSkillsById = {}; // the active child's own skills (skillsForGroep), see selectProfile
let session = null;
let currentExercise = null;
let activeProfileId = null;

const SCREENS = ['profiles', 'start', 'soon', 'setup', 'session', 'pause', 'summary'];

function el(id) {
  return document.getElementById(id);
}

function showScreen(name) {
  SCREENS.forEach((screen) => {
    el(`screen-${screen}`).classList.toggle('hidden', screen !== name);
  });
  // During practice the card sits at the top, so question and answer stay above the iPad keyboard.
  // The pause screen counts as practice too: the parent link stays hidden there.
  document.body.classList.toggle('in-session', name === 'session' || name === 'pause');
  stopSpeaking();
}

function init() {
  // An old copy of the page with new scripts (or an old utils.js): get a fresh page first.
  if (typeof pageIsStale !== 'function') {
    if (!location.search.includes('fresh=')) location.replace(`${location.pathname}?fresh=${Date.now()}`);
    return;
  }
  if (pageIsStale()) return;
  curriculumById = {};
  CURRICULUM.skills.forEach((s) => { curriculumById[s.id] = s; });
  // A built skill without a groep range would silently never be practised.
  CURRICULUM.skills.filter((s) => s.implemented && !s.groepen)
    .forEach((s) => console.error(`Vaardigheid ${s.id} mist "groepen" en komt nooit aan bod.`));
  appState = loadState();
  el('start-button').addEventListener('click', startSession);
  el('play-again-button').addEventListener('click', showGreeting);
  buildAnswerInputs();
  el('submit-button').addEventListener('click', () => {
    onSubmit();
    // A tap may count as a user action to (re)open the iPad keyboard: keep the answer box focused.
    if (!el('answer-area').classList.contains('hidden')) answerInputs[0].focus();
  });
  el('next-button').addEventListener('click', onNext);
  el('pause-button').addEventListener('click', pauseSession);
  el('resume-button').addEventListener('click', resumeSession);
  // Switching to another app or locking the iPad pauses too, so coming back is calm.
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseSession(); });
  // Pressing a button must not pull focus away from the answer box (that closes the iPad keyboard).
  el('speak-button').addEventListener('click', speakExercise);
  // Some browsers list their voices only after a moment: re-check whether a Dutch one exists.
  // iOS 15 has speechSynthesis but not its addEventListener (this stopped the whole start-up on an
  // older iPad); there the voices are simply read when an exercise is shown.
  optionalFeature(() => {
    if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', updateSpeakButton);
    }
  });
  ['submit-button', 'next-button', 'speak-button']
    .forEach((id) => el(id).addEventListener('mousedown', (e) => e.preventDefault()));
  optionalFeature(() => {
    if (!window.visualViewport) return;
    // When the keyboard opens or the iPad turns: question back at the top, and resized to fit.
    window.visualViewport.addEventListener('resize', keepExerciseInView);
  });
  // Tapping the answer box brings the keyboard up; not every iPad reports that as a resize.
  answerInputs.forEach((input) => input.addEventListener('focus', keepExerciseInView));
  el('delete-profile-button').addEventListener('click', onDeleteProfile);
  el('switch-profile-button').addEventListener('click', showProfiles);
  el('summary-switch-button').addEventListener('click', showProfiles);
  el('soon-back-button').addEventListener('click', showProfiles);
  el('open-setup-button').addEventListener('click', () => showSetup(null));
  el('setup-back-button').addEventListener('click', showProfiles);
  el('profile-form').addEventListener('submit', onProfileFormSubmit);
  const signInOrRetry = () => {
    if (window.Cloud.state === 'failed' && window.Cloud.email) window.Cloud.retry();
    else if (window.Cloud.state === 'failed') location.reload(); // the cloud code didn't load: try again
    else window.Cloud.signIn();
  };
  el('sync-signin-button').addEventListener('click', signInOrRetry);
  el('fetch-children-button').addEventListener('click', signInOrRetry);
  el('sync-signout-button').addEventListener('click', () => window.Cloud.signOut());
  showProfiles();
  optionalFeature(startCloudSync);
}

// The exercise back at the top and sized to what is visible - now, and again once the keyboard has
// finished sliding in (the iPad scrolls the page to the answer box a moment later).
function keepExerciseInView() {
  const refit = () => {
    if (el('screen-session').classList.contains('hidden')) return;
    window.scrollTo(0, 0);
    fitSessionToScreen();
  };
  refit();
  REFIT_DELAYS_MS.forEach((ms) => setTimeout(refit, ms));
}

// Extras (read-aloud, keyboard fitting, cloud sync) differ per browser and iPad age. If setting
// one up fails, practising must still work: the problem is noted in the diagnostics line instead
// of stopping the whole start-up.
function optionalFeature(setup) {
  try {
    setup();
  } catch (e) {
    el('diag-errors').textContent += ` · extra uitgeschakeld: ${e.message}`;
  }
}

// Cloud sync (js/cloud.js): this page's data goes up after every save; changes made on other
// iPads come in here.
function startCloudSync() {
  if (!window.Cloud) return;
  window.Cloud.start({
    getState: () => appState,
    replaceState: (state) => {
      appState = state;
      saveState(appState);
      if (activeProfileId && !appState.profiles[activeProfileId]) activeProfileId = null;
      refreshAfterSync();
    },
    remoteChanges: onCloudChanges,
    statusChanged: renderSyncBlock
  });
}

// What other iPads did comes in here, combined with this iPad's own changes (applyRemoteChange). The
// child practising right now is updated in place, so their running session goes on undisturbed;
// only that session's own record stays this iPad's.
function onCloudChanges(changes) {
  const practising = session && !session.record.completed
    ? { profileId: activeProfileId, sessionId: String(session.record.id) }
    : {};
  let changed = false;
  changes.forEach((change) => { if (applyRemoteChange(appState, change, practising)) changed = true; });
  if (!changed) return;
  saveState(appState);
  refreshAfterSync();
}

function visibleScreen() {
  return SCREENS.find((name) => !el(`screen-${name}`).classList.contains('hidden'));
}

// Screens that show names or stars are redrawn; practice and the setup form are never interrupted.
function refreshAfterSync() {
  const screen = visibleScreen();
  if (screen === 'profiles') showProfiles();
  else if (screen === 'start') {
    if (!activeProfile()) showProfiles();
    else showGreeting();
  } else if (screen === 'setup') renderSetupList();
}

// The small line under the app: version, children on this iPad and the cloud's state.
function renderDiagnostics() {
  const cloud = window.Cloud;
  const cloudText = !cloud ? 'niet geladen' : cloud.state + (cloud.email ? ` (${cloud.email})` : '') + (cloud.problem ? `: ${cloud.problem}` : '');
  el('diag-info').textContent = `versie ${APP_VERSION} · ${listProfiles(appState).length} kinderen op deze iPad · cloud: ${cloudText}`;
}

// On an iPad without children yet, signing in is offered right on the first screen.
function renderFetchChildren() {
  renderDiagnostics();
  const cloud = window.Cloud;
  const offer = !!cloud && listProfiles(appState).length === 0 && ['signedOut', 'linking', 'failed'].includes(cloud.state);
  el('fetch-children').classList.toggle('hidden', !offer);
  // Children here, but not sharing: what they practise stays on this iPad until a parent signs in
  // again (then it is combined with the other iPads).
  const notSharing = !!cloud && !offer && listProfiles(appState).length > 0 && ['signedOut', 'failed'].includes(cloud.state);
  el('sync-warning').classList.toggle('hidden', !notSharing);
  if (!offer) return;
  el('fetch-children-button').classList.toggle('hidden', cloud.state === 'linking');
  el('fetch-children-status').textContent = cloud.state === 'signedOut' && !cloud.problem
    ? 'Voor ouders: log in met het Google-account van jullie gezin.'
    : cloud.statusText();
}

function renderSyncBlock() {
  renderFetchChildren();
  const cloud = window.Cloud;
  const configured = !!cloud && cloud.state !== 'unconfigured';
  el('sync-block').classList.toggle('hidden', !configured);
  el('storage-note').textContent = configured && cloud.state === 'on'
    ? 'Namen en voortgang staan op deze iPad en in jullie eigen, afgeschermde cloud.'
    : 'Namen en voortgang staan alleen op dit apparaat.';
  if (!configured) return;
  el('sync-status').textContent = cloud.statusText();
  const signedIn = !!cloud.email;
  const canSignIn = cloud.state === 'signedOut' || (cloud.state === 'failed' && !!cloud.email);
  el('sync-signin-button').classList.toggle('hidden', !canSignIn);
  el('sync-signin-button').textContent = signedIn ? 'Opnieuw proberen' : 'Inloggen met Google';
  el('sync-signout-button').classList.toggle('hidden', !signedIn);
}

// The active child's own skills; follows their groep (also after a change in another tab).
function loadChildSkills() {
  childSkillsById = Object.fromEntries(
    skillsForGroep(CURRICULUM.skills, practiceGroep(activeProfile())).map((s) => [s.id, s])
  );
}

function activeProfile() {
  return appState.profiles[activeProfileId];
}

function profileSkillStates() {
  return (activeProfile() && activeProfile().skills) || {};
}

function currentSkillState(skill) {
  const groep = practiceGroep(activeProfile());
  const startTier = personalStartTier(skill, profileSkillStates(), childSkillsById, groep);
  return getSkillState(appState, activeProfileId, skill, startTier);
}

// "Wie gaat er oefenen?" - shown every time, so on a shared iPad nobody practises on a sibling's profile.
function showProfiles() {
  appState = latestState(appState);
  const profiles = listProfiles(appState);
  const container = el('profile-buttons');
  container.innerHTML = '';
  profiles.forEach(({ id, profile }) => {
    const button = document.createElement('button');
    button.className = 'big-button profile-button';
    button.type = 'button';
    button.textContent = profile.name;
    button.addEventListener('click', () => selectProfile(id));
    container.appendChild(button);
  });
  el('no-profiles').classList.toggle('hidden', profiles.length > 0);
  renderFetchChildren();
  showScreen('profiles');
}

function selectProfile(id) {
  activeProfileId = id;
  appState.lastProfileId = id;
  loadChildSkills();
  saveState(appState);
  if (canPractise(activeProfile())) {
    showGreeting();
  } else {
    el('soon-greeting').textContent = `Hoi ${activeProfile().name}!`;
    el('soon-text').textContent = hasFinishedPrimarySchool(activeProfile())
      ? 'Je hebt de basisschool afgerond. Knap gedaan! 🎓'
      : 'Jouw oefeningen komen er binnenkort aan!';
    showScreen('soon');
  }
}

function showGreeting() {
  const profile = activeProfile();
  el('greeting').textContent = `Hoi ${profile.name}! Klaar om te oefenen?`;
  renderWeek(el('week-dots'), el('week-message'), profile);
  const stars = profile.stars || 0;
  el('star-total').textContent = `★ ${walletStars(profile)} in je spaarpot`;
  // The family goal counts earned stars: buying something doesn't move it further away.
  const goal = profile.familyGoal;
  el('family-goal').classList.toggle('hidden', !goal);
  if (goal) {
    el('family-goal').textContent = stars >= goal.stars
      ? `Groot doel gehaald: ${goal.text}!`
      : `Groot doel: ${goal.text} — nog ${goal.stars - stars} ★ verdienen`;
  }
  const weeks = weeksInARow(profile);
  el('weeks-in-row').textContent = `${weeks} weken op rij je weekdoel gehaald!`;
  el('weeks-in-row').classList.toggle('hidden', weeks < 2);
  showScreen('start');
}

function renderWeek(dotsEl, messageEl, profile) {
  dotsEl.innerHTML = '';
  weekDots(profile).forEach((day) => {
    const dot = document.createElement('div');
    dot.className = `week-dot${day.done ? ' done' : ''}${day.today ? ' today' : ''}`;
    dot.appendChild(Object.assign(document.createElement('span'), { className: 'dot' }));
    dot.appendChild(Object.assign(document.createElement('span'), { className: 'day', textContent: day.label }));
    dotsEl.appendChild(dot);
  });
  messageEl.textContent = weekGoalMessage(profile);
}

// Parent setup: add or edit a child. The parent picks the groep for this school year; it moves up
// by itself every 1 August (currentGroep in profiles.js).
function groepLabel(profile) {
  const groep = currentGroep(profile);
  if (groep > LAST_GROEP) return 'basisschool klaar';
  return groep ? `groep ${groep}` : 'nog niet op school';
}

function renderSetupList() {
  const list = el('setup-list');
  list.innerHTML = '';
  listProfiles(appState).forEach(({ id, profile }) => {
    const item = document.createElement('li');
    item.appendChild(document.createTextNode(`${profile.name} (${groepLabel(profile)}) `));
    const edit = Object.assign(document.createElement('button'), { type: 'button', className: 'link-button', textContent: 'wijzig' });
    edit.addEventListener('click', () => showSetup(id));
    item.appendChild(edit);
    list.appendChild(item);
  });
}

function showSetup(profileId) {
  renderSetupList();
  const profile = profileId ? appState.profiles[profileId] : null;
  el('profile-form-title').textContent = profile ? `${profile.name} wijzigen` : 'Kind toevoegen';
  el('profile-id').value = profileId || '';
  el('profile-name').value = profile ? profile.name : '';
  el('profile-groep').value = String(profile ? Math.min(LAST_GROEP, currentGroep(profile)) : DEFAULT_GROEP);
  el('profile-weekgoal').value = String(profile ? profile.weekGoal : DEFAULT_WEEK_GOAL);
  el('profile-goal-stars').value = profile && profile.familyGoal ? profile.familyGoal.stars : '';
  el('profile-goal-text').value = profile && profile.familyGoal ? profile.familyGoal.text : '';
  el('profile-current-stars').textContent = profile
    ? `${profile.name} heeft ${profile.stars || 0} ★ verdiend (nu ${walletStars(profile)} ★ in de spaarpot).`
    : '';
  el('profile-form-error').textContent = '';
  el('delete-profile-button').classList.toggle('hidden', !profile);
  el('delete-profile-button').textContent = profile ? `${profile.name} verwijderen` : '';
  renderSyncBlock();
  showScreen('setup');
}

function onDeleteProfile() {
  const id = el('profile-id').value;
  const profile = appState.profiles[id];
  if (!profile) return;
  const sure = confirm(`${profile.name} verwijderen? Alle sterren en oefeningen van ${profile.name} worden gewist. Dit kan niet ongedaan worden gemaakt.`);
  if (!sure) return;
  appState = latestState(appState);
  const sessionIds = appState.sessions.filter((s) => s.profileId === id).map((s) => s.id);
  deleteProfile(appState, id);
  saveState(appState);
  if (window.Cloud) window.Cloud.deleteProfile(id, sessionIds);
  if (activeProfileId === id) activeProfileId = null;
  showProfiles();
}

function onProfileFormSubmit(e) {
  e.preventDefault();
  const name = el('profile-name').value.trim();
  if (!name) {
    el('profile-form-error').textContent = 'Vul een naam in.';
    return;
  }
  // Optional family reward: both fields filled, or both empty (no reward).
  const goalStars = Number(el('profile-goal-stars').value);
  const goalText = el('profile-goal-text').value.trim();
  if ((goalText && !(Number.isInteger(goalStars) && goalStars > 0)) || (!goalText && el('profile-goal-stars').value !== '')) {
    el('profile-form-error').textContent = 'Vul bij het groot doel allebei in: een aantal sterren en wat jullie dan doen.';
    return;
  }
  appState = latestState(appState);
  const existing = appState.profiles[el('profile-id').value];
  const groep = Number(el('profile-groep').value);
  // Only a changed groep starts a new count; otherwise the school year it was set in stays.
  const groepChanged = !existing || groep !== Math.min(LAST_GROEP, currentGroep(existing));
  saveProfile(appState, el('profile-id').value || null, {
    name,
    ...(groepChanged ? { groep, groepSchoolYear: schoolYearOf() } : {}),
    weekGoal: Number(el('profile-weekgoal').value),
    familyGoal: goalText ? { stars: goalStars, text: goalText } : null
  });
  saveState(appState);
  showProfiles();
}

function tierConfigFor(skill, tier) {
  return skill.tiers.find((t) => t.tier === tier) || skill.tiers[skill.tiers.length - 1];
}

function startSession() {
  appState = latestState(appState); // pick up a backup restored in another tab since this page loaded
  const groep = practiceGroep(activeProfile());
  const selection = selectSessionSkills(Object.values(childSkillsById), profileSkillStates(), groep);
  const record = startSessionRecord(appState, activeProfileId, selection);
  saveState(appState);
  session = {
    record, // the stored log for the parent view, saved after every exercise
    groep,
    targetMs: sessionMinutes(activeProfile()) * 60 * 1000,
    starsAtStart: activeProfile().stars || 0,
    starsEarned: 0,
    levelUps: [], // category names, for "Niveau omhoog: Klinkers!"
    droppedSkills: [], // skills that went down a level this session: at most once (D23)
    solvedWithHelp: 0,
    asked: new Set(), // exercises asked this session, to avoid repeats
    autoNextTimer: null,
    skillIds: selection.map((s) => s.skillId),
    activeMs: 0,
    exerciseCount: 0,
    exerciseStartedAt: null,
    previousSkillId: null,
    followUps: [], // [{ skillId, dueAt }] fresh exercise to check understanding after a shown solution
    followUpQueued: new Set(),
    masteredAsked: [], // mastered skills that already came up: once per session is enough
    examplesShown: [], // skills whose worked example was shown this session
    pendingPick: null, // the exercise waiting behind a worked example
    hintLevel: 0,
    hadMistake: false,
    results: {} // skillId -> { attempts, correctFirstTry }
  };
  showScreen('session');
  updateProgress();
  nextExercise();
}

function nextExercise() {
  const dueIndex = session.followUps.findIndex(
    (f) => f.dueAt <= session.exerciseCount && f.skillId !== session.previousSkillId
  );
  let pick;
  // Confidence first: a session opens with exercises the child is good at, and right after a worked
  // solution comes one they can do. (Children quit after one that went wrong, most of all when it
  // was the first of the session.)
  const warmingUp = session.exerciseCount < WARM_UP_EXERCISES;
  if (warmingUp || session.justStruggled) {
    const confident = confidentSkillIds(profileSkillStates(), childSkillsById, [session.previousSkillId]);
    const choice = confident.slice(0, CONFIDENT_CHOICES);
    if (choice.length) {
      pick = {
        skillId: pickRandom(choice),
        reason: warmingUp ? 'opwarmen met iets dat je goed kunt' : 'na de uitleg eerst een opdracht die je goed kunt'
      };
    }
  }
  session.justStruggled = false;
  if (!pick && dueIndex >= 0) {
    const [followUp] = session.followUps.splice(dueIndex, 1);
    pick = { skillId: followUp.skillId, reason: 'controle na uitleg' };
  }
  if (!pick) {
    pick = pickNextSkill(session.skillIds, childSkillsById, profileSkillStates(), session.previousSkillId, session.groep, session.masteredAsked);
  }
  const skill = curriculumById[pick.skillId];
  const skillState = currentSkillState(skill);
  // A level above the child's ceiling (e.g. reached before the ceiling existed) comes down first,
  // before the example too: it must show an exercise of the level the child is about to get.
  pick.ceilingChange = applyCeiling(skill, skillState, session.groep);
  if (needsExample(skillState) && !session.examplesShown.includes(pick.skillId)) showExample(pick, skillState);
  else renderExercise(pick);
}

// A worked example before the exercise itself: the same kind with its solution, to look at, not to
// answer. It doesn't count as an exercise (no time, no star, no level).
function showExample(pick, skillState) {
  const skill = curriculumById[pick.skillId];
  const firstTime = !skillState.introSeen;
  skillState.introSeen = true;
  session.examplesShown.push(skill.id);
  session.pendingPick = pick;

  currentExercise = freshExercise(skill, tierConfigFor(skill, skillState.tier));
  currentExercise.answersGiven = [];
  session.hintLevel = 0;
  session.awaitingNext = false;
  stopSpeaking();
  updateSpeakButton();
  renderPrompt(currentExercise);
  const solution = getHint(currentExercise.exerciseType, MAX_HINT_LEVEL, currentExercise.hintContext);
  el('feedback').textContent = `${firstTime ? EXAMPLE_NEW : EXAMPLE_AGAIN} ${solution}`;
  el('feedback').className = 'feedback feedback-hint'; // the hint colour: nothing went wrong here
  el('answer-area').classList.add('hidden');
  el('next-button').textContent = EXAMPLE_BUTTON;
  el('next-button').classList.remove('hidden');
  el('next-button').focus();
  window.scrollTo(0, 0);
  fitSessionToScreen();
}

function renderExercise(pick) {
  const skill = curriculumById[pick.skillId];
  const skillState = currentSkillState(skill);
  const tierConfig = tierConfigFor(skill, skillState.tier);
  if (isMastered(skill, skillState, session.groep) && !session.masteredAsked.includes(skill.id)) session.masteredAsked.push(skill.id);

  currentExercise = freshExercise(skill, tierConfig);
  currentExercise.pickReason = pick.reason;
  currentExercise.ceilingChange = pick.ceilingChange;
  currentExercise.tier = skillState.tier;
  currentExercise.answersGiven = [];
  session.hintLevel = 0;
  session.hadMistake = false;
  session.exerciseStartedAt = Date.now();

  stopSpeaking();
  updateSpeakButton();
  renderPrompt(currentExercise);
  el('feedback').textContent = '';
  el('feedback').className = 'feedback';

  session.awaitingNext = false;
  el('answer-area').classList.remove('hidden');
  el('next-button').classList.add('hidden');
  el('submit-button').classList.remove('hidden');
  // Focus the first box before hiding any unused box: if the focused box were hidden first, the iPad
  // closes the keyboard, and it can't reopen it when this runs from the auto-continue timer.
  answerInputs[0].focus();
  layoutAnswerFields();
  window.scrollTo(0, 0);
  fitSessionToScreen();
}

// The boxes this exercise needs, emptied: one or two.
function layoutAnswerFields() {
  answerInputs.forEach((input, i) => {
    const field = currentExercise.answerFields[i];
    input.value = '';
    input.parentElement.classList.toggle('hidden', !field);
    if (!field) return;
    input.dataset.key = field.key;
    input.parentElement.querySelector('.field-label').textContent = field.label || '';
  });
}

// The answer boxes are created once and reused for every exercise. On the iPad the keyboard only opens
// on a tap, so the auto-continue (no tap) can only keep it up if the same box simply stays focused.
let answerInputs = [];

function buildAnswerInputs() {
  const container = el('answer-fields');
  container.innerHTML = '';
  answerInputs = [0, 1].map((i) => {
    const wrapper = Object.assign(document.createElement('label'), { className: 'answer-field' });
    wrapper.appendChild(Object.assign(document.createElement('span'), { className: 'field-label' }));
    // Asks the iPad not to suggest or correct words. That is no guarantee: step 3 tests it on real
    // iPads, and otherwise tiles or an own keyboard take this box's place.
    const input = Object.assign(document.createElement('input'), {
      type: 'text', autocomplete: 'off', spellcheck: false, className: 'answer-input-field'
    });
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'none');
    input.addEventListener('keydown', (e) => onAnswerKeydown(e, input));
    wrapper.appendChild(input);
    container.appendChild(wrapper);
    return input;
  });
}

function activeInputs() {
  return answerInputs.slice(0, currentExercise.answerFields.length);
}

function onAnswerKeydown(e, input) {
  if (session.awaitingNext) {
    // During the pause after a correct answer: Enter moves on now; other typing is ignored.
    e.preventDefault();
    if (e.key === 'Enter') onNext();
    return;
  }
  if (e.key !== 'Enter') return;
  // Without this, the same Enter press also "clicks" the Volgende button that
  // receives focus after a shown solution, skipping the feedback entirely.
  e.preventDefault();
  // In a two-field answer, Enter in the first field moves on to the empty second one.
  const inputs = activeInputs();
  const next = inputs[inputs.indexOf(input) + 1];
  if (next && next.value.trim() === '') {
    next.focus();
    return;
  }
  onSubmit();
}

// No exact repeats within a session while unused variations remain. Some skills are small, so after
// enough tries a repeat is accepted rather than looping forever.
function freshExercise(skill, tierConfig) {
  let exercise;
  let key;
  for (let tries = 0; tries < MAX_TRIES_FOR_NEW_EXERCISE; tries++) {
    exercise = Exercises[skill.exerciseType](tierConfig, skill);
    // The question text alone isn't enough: in a dictation every exercise asks the same question.
    key = `${exercise.prompt}|${JSON.stringify(exercise.correctAnswer)}`;
    if (!session.asked.has(key)) break;
  }
  session.asked.add(key);
  return exercise;
}

function renderPrompt(exercise) {
  const promptEl = el('exercise-prompt');
  promptEl.classList.toggle('long', exercise.prompt.length > LONG_PROMPT_CHARS);
  promptEl.textContent = exercise.prompt;
}

// Everything in an exercise (question, hint, answer box) should fit above the iPad keyboard
// without scrolling. Font sizes in the session use --fit; shrink step by step until the card fits.
function fitSessionToScreen() {
  if (el('screen-session').classList.contains('hidden')) return;
  const style = document.body.style;
  const card = document.querySelector('.card');
  const view = window.visualViewport;
  const visibleHeight = view ? view.height : window.innerHeight;
  const visibleWidth = view ? view.width : window.innerWidth;
  // Wide but short (an iPad lying down with the keyboard up): question left, answer right. Decided
  // from what is really visible; the page's own height doesn't change when the keyboard comes up.
  document.body.classList.toggle('wide-short', visibleWidth > visibleHeight && visibleHeight <= WIDE_SHORT_MAX_HEIGHT);
  let fit = 1;
  style.setProperty('--fit', fit);
  while (card.getBoundingClientRect().bottom > visibleHeight && fit > MIN_FIT + 0.001) {
    fit = Math.round((fit - FIT_STEP) * 100) / 100;
    style.setProperty('--fit', fit);
  }
}

// 🔊 Read aloud with the device's own Dutch voice, only on a tap. Step 3 tests on real iPads
// whether that voice is clear enough for a dictation.
function dutchVoice() {
  return window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('nl'));
}

// Some browsers list their voices only later; an empty list is worth a try with lang nl-NL.
function canSpeakDutch() {
  if (!('speechSynthesis' in window)) return false;
  return window.speechSynthesis.getVoices().length === 0 || !!dutchVoice();
}

function speakExercise() {
  if (!currentExercise || !('speechSynthesis' in window)) return;
  const parts = [currentExercise.speech || currentExercise.prompt];
  const feedback = el('feedback');
  if (feedback.textContent && !feedback.classList.contains('feedback-correct')) parts.push(feedback.textContent);
  speakText(parts.join(' '));
}

function speakText(text) {
  stopSpeaking();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'nl-NL';
  const voice = dutchVoice();
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

function updateSpeakButton() {
  el('speak-button').classList.toggle('hidden', !(activeProfile() && offersReadAloud(activeProfile()) && canSpeakDutch()));
}

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// What the child typed, per answer box, as text.
function readAnswer() {
  const values = {};
  activeInputs().forEach((input) => { values[input.dataset.key] = normalizeAnswer(input.value); });
  return { values, complete: Object.values(values).every((value) => value !== '') };
}

function formatAnswer(values) {
  return currentExercise.answerFields.map((field) => values[field.key]).join(' ');
}

function isCorrect(values) {
  // An exercise can bring its own check, e.g. for a word with more than one right spelling.
  if (currentExercise.checkAnswer) return currentExercise.checkAnswer(values);
  return Object.keys(currentExercise.correctAnswer).every(
    (key) => answerMatches(values[key], currentExercise.correctAnswer[key], currentExercise.caseSensitive)
  );
}

function onSubmit() {
  if (session.awaitingNext || session.pendingPick) return; // already answered correctly, or a worked example is showing
  const { values, complete } = readAnswer();
  // An empty box is not a wrong answer: it doesn't count against the level.
  if (!complete) {
    el('feedback').textContent = currentExercise.lastHelpText || EMPTY_MESSAGE;
    el('feedback').className = 'feedback feedback-hint';
    fitSessionToScreen();
    return;
  }

  const answer = formatAnswer(values);
  const correct = isCorrect(values);
  // The same wrong answer straight again: the tip wasn't read. Once per exercise it doesn't count as a
  // try; the tip stays, lit up (D23). A second time it counts, so no child can get stuck here.
  const previous = currentExercise.answersGiven[currentExercise.answersGiven.length - 1];
  if (!correct && answer === previous && !currentExercise.repeated) {
    currentExercise.repeated = true;
    el('feedback').textContent = `${REPEATED_MESSAGE} ${currentExercise.lastHelpText || ''}`.trim();
    el('feedback').className = 'feedback feedback-hint feedback-again';
    clearAnswerFields();
    fitSessionToScreen();
    return;
  }

  currentExercise.answersGiven.push(answer);
  if (correct) {
    concludeExercise(true);
  } else {
    session.hadMistake = true;
    session.hintLevel += 1;
    if (session.hintLevel >= MAX_HINT_LEVEL) {
      concludeExercise(false);
    } else if (session.hintLevel === 1) {
      // After the first wrong answer: a tip about exactly this mistake when the exercise knows it,
      // otherwise the first hint. Later the usual hints follow, which help more than the same tip.
      const tip = (currentExercise.mistakeTips || []).find((t) => t.match(values));
      showHint(tip ? tip.text : null);
    } else {
      showHint();
    }
  }
}

// `text`: instead of the usual hint for this level (a tip about the mistake just made).
function showHint(text = null) {
  const hintText = text || getHint(currentExercise.exerciseType, session.hintLevel, currentExercise.hintContext);
  el('feedback').textContent = hintText;
  el('feedback').className = 'feedback feedback-hint';
  currentExercise.lastHelpText = hintText;
  clearAnswerFields();
  fitSessionToScreen();
}

function clearAnswerFields() {
  activeInputs().forEach((i) => { i.value = ''; });
  answerInputs[0].focus();
}

function concludeExercise(solved) {
  const skillId = currentExercise.skillId;
  const skill = curriculumById[skillId];
  const recordedCorrect = solved && !session.hadMistake;

  const spentMs = Date.now() - session.exerciseStartedAt;
  session.activeMs += Math.min(spentMs, MAX_COUNTED_MS_PER_EXERCISE);
  session.exerciseCount += 1;
  session.previousSkillId = skillId;

  const skillState = currentSkillState(skill);
  // Compared with the level just before this answer: a level changed on another iPad meanwhile
  // (merged in) is not a level up earned here.
  const tierBefore = skillState.tier;
  // Right but slow (pauses excluded): counts as right, but not towards a level up. Only for an
  // exercise that sets its own limit; `slowAfterMs` must leave out listening and reading time.
  const slow = recordedCorrect && !!currentExercise.slowAfterMs && spentMs > currentExercise.slowAfterMs;
  const levelChange = recordAnswer(skill, skillState, recordedCorrect, groepCeilingTier(skill, session.groep), slow, {
    calibrationTop: groepStartTier(skill, session.groep),
    solutionShown: !solved,
    noDrop: session.droppedSkills.includes(skillId)
  });
  session.justStruggled = !solved;
  if (skillState.tier > tierBefore) session.levelUps.push(skill.category);
  if (skillState.tier < tierBefore) session.droppedSkills.push(skillId);
  // A star for every exercise finished correctly, also after a hint: getting there counts.
  if (solved) {
    activeProfile().stars = (activeProfile().stars || 0) + 1;
    session.starsEarned += 1;
    if (session.hadMistake) session.solvedWithHelp += 1;
  }
  session.record.exercises.push({
    at: new Date().toISOString(),
    skillId,
    tier: currentExercise.tier,
    // Exercises can share one question (a dictation): the log also says which word it was about.
    prompt: currentExercise.logPrompt || currentExercise.prompt,
    answers: currentExercise.answersGiven,
    firstTryCorrect: recordedCorrect,
    slow,
    hintsShown: Math.min(session.hintLevel, MAX_HINT_LEVEL - 1),
    solutionShown: !solved,
    seconds: Math.round(spentMs / 1000),
    reason: currentExercise.pickReason,
    levelChange: [currentExercise.ceilingChange, levelChange].filter(Boolean).join('; ') || null,
    ...(currentExercise.repeated ? { repeated: true } : {}) // the same wrong answer typed twice
  });
  session.record.activeSeconds = Math.round(session.activeMs / 1000);
  saveState(appState);

  if (!session.results[skillId]) session.results[skillId] = { attempts: 0, correctFirstTry: 0 };
  session.results[skillId].attempts += 1;
  if (recordedCorrect) session.results[skillId].correctFirstTry += 1;

  if (!solved && !session.followUpQueued.has(skillId)) {
    // Never got it right, even with hints: check understanding again later with a fresh exercise.
    session.followUpQueued.add(skillId);
    session.followUps.push({ skillId, dueAt: session.exerciseCount + randomInt(2, 4) });
  }

  const feedbackEl = el('feedback');
  if (solved) {
    const praise = session.hadMistake ? pickRandom(PRAISE_WITH_HELP) : pickRandom(PRAISE_FIRST_TRY);
    feedbackEl.textContent = `${praise}  +1 ★`;
    feedbackEl.className = 'feedback feedback-correct';
  } else {
    const solution = getHint(currentExercise.exerciseType, MAX_HINT_LEVEL, currentExercise.hintContext);
    feedbackEl.textContent = `Bijna! Zo los je hem op: ${solution}`;
    feedbackEl.className = 'feedback feedback-solution';
  }

  updateProgress();
  el('next-button').textContent = sessionTimeReached() ? 'Klaar!' : 'Volgende';
  el('next-button').classList.remove('hidden');
  if (solved) {
    // Keep the flow going: the answer box stays visible and focused (so the iPad keyboard stays
    // up) and the next exercise follows by itself. "Volgende" remains for an impatient tap.
    session.awaitingNext = true;
    el('submit-button').classList.add('hidden');
    session.autoNextTimer = setTimeout(onNext, AUTO_NEXT_MS);
  } else {
    // After a shown solution the child taps on, so it gets read (the keyboard goes down meanwhile).
    el('answer-area').classList.add('hidden');
    el('next-button').focus();
  }
  fitSessionToScreen();
}

// Pause: nothing runs on (no auto-continue, no time counted) until the child taps Verder.
function pauseSession() {
  if (!session || session.pausedAt || el('screen-session').classList.contains('hidden')) return;
  clearTimeout(session.autoNextTimer);
  session.autoNextTimer = null;
  session.pausedAt = Date.now();
  if (document.activeElement) document.activeElement.blur(); // keyboard down
  showScreen('pause');
}

function resumeSession() {
  if (!session || !session.pausedAt) return;
  // The pause doesn't count as time spent on this exercise (nor towards the session's minutes).
  session.exerciseStartedAt += Date.now() - session.pausedAt;
  session.pausedAt = null;
  showScreen('session');
  // This tap is what lets the iPad open the keyboard again, so focus now, not later.
  if (session.awaitingNext) {
    onNext(); // paused during "Goed!": straight on to the next one
  } else if (!el('answer-area').classList.contains('hidden')) {
    answerInputs[0].focus();
  } else {
    el('next-button').focus();
  }
  fitSessionToScreen();
}

function sessionTimeReached() {
  return session.activeMs >= session.targetMs;
}

function updateProgress() {
  el('progress-fill').style.width = `${Math.min(100, (session.activeMs / session.targetMs) * 100)}%`;
}

function onNext() {
  // A tap during the auto-continue pause and the timer must not both advance.
  clearTimeout(session.autoNextTimer);
  session.autoNextTimer = null;
  if (el('next-button').classList.contains('hidden')) return;
  if (session.pendingPick) {
    // The worked example has been looked at: now the child's own exercise of that kind.
    const pick = session.pendingPick;
    session.pendingPick = null;
    renderExercise(pick);
    return;
  }
  if (sessionTimeReached()) {
    showSummary();
  } else {
    nextExercise();
  }
}

function showSummary() {
  // A double tap on "Klaar!" must not pay out the session bonus twice.
  if (session.record.completed) return;
  let totalAttempts = 0;
  let totalCorrect = 0;
  const byCategory = {}; // "Klinkers" -> { attempts, correctFirstTry }, instead of one line per skill
  Object.entries(session.results).forEach(([skillId, r]) => {
    totalAttempts += r.attempts;
    totalCorrect += r.correctFirstTry;
    const category = curriculumById[skillId].category;
    if (!byCategory[category]) byCategory[category] = { attempts: 0, correctFirstTry: 0 };
    byCategory[category].attempts += r.attempts;
    byCategory[category].correctFirstTry += r.correctFirstTry;
  });

  const strong = [];
  const needsPractice = [];
  Object.entries(byCategory).forEach(([category, r]) => {
    (r.correctFirstTry / r.attempts >= SUMMARY_STRONG_RATE ? strong : needsPractice).push(category);
  });

  const profile = activeProfile();
  const celebrations = [];
  let bonus = STAR_BONUS.sessionDone;
  [...new Set(session.levelUps)].forEach((category) => celebrations.push(`Niveau omhoog: ${category}!`));
  bonus += session.levelUps.length * STAR_BONUS.levelUp;
  if (recordPracticeDay(profile)) {
    bonus += STAR_BONUS.weekGoal;
    celebrations.push(`Weekdoel gehaald! +${STAR_BONUS.weekGoal} ★`);
  }
  profile.stars = (profile.stars || 0) + bonus;
  celebrations.push(...starCelebrations(profile, session.starsAtStart));
  if (session.solvedWithHelp > 0) {
    const n = session.solvedWithHelp;
    celebrations.push(`Je hebt ${n} ${n === 1 ? 'opdracht' : 'opdrachten'} opgelost met een hint: goed doorgezet!`);
  }

  session.record.completed = true;
  saveState(appState);

  el('summary-score').textContent = `${totalCorrect} van de ${totalAttempts} goed`;
  el('summary-count').textContent = `${totalAttempts} ${totalAttempts === 1 ? 'opdracht' : 'opdrachten'} gemaakt`;
  el('summary-stars').textContent = `+${session.starsEarned + bonus} ★ verdiend · ★ ${walletStars(profile)} in je spaarpot`;
  renderCelebrations('summary-celebrations', celebrations);
  renderList('summary-strong', strong, 'Nog geen duidelijk sterke vaardigheden deze keer.');
  renderList('summary-practice', needsPractice, 'Niets om extra te oefenen — sterk gedaan!');
  renderWeek(el('summary-week-dots'), el('summary-week-message'), profile);

  showScreen('summary');
}

// What the stars earned since `starsBefore` brought: a new figure (from step 7), the family goal.
function starCelebrations(profile, starsBefore) {
  const lines = charactersUnlockedBetween(starsBefore, profile.stars)
    .map((character) => `Nieuw: ${character.emoji} ${character.name}!`);
  if (familyGoalReachedBetween(profile.familyGoal, starsBefore, profile.stars)) {
    lines.push(`Groot doel gehaald: ${profile.familyGoal.text}! Laat het aan je ouders zien.`);
  }
  return lines;
}

function renderCelebrations(listId, items) {
  const list = el(listId);
  list.innerHTML = '';
  items.forEach((text) => list.appendChild(Object.assign(document.createElement('li'), { textContent: text })));
}

function renderList(elementId, items, emptyText) {
  const container = el(elementId);
  container.innerHTML = '';
  if (items.length === 0) {
    const li = document.createElement('li');
    li.textContent = emptyText;
    li.className = 'empty';
    container.appendChild(li);
    return;
  }
  items.forEach((name) => {
    const li = document.createElement('li');
    li.textContent = name;
    container.appendChild(li);
  });
}

// Another tab (the parent view) changed the saved data, e.g. restored a backup: adopt it
// instead of overwriting it on the next save. A running session's record is kept.
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  appState = latestState(appState);
  if (activeProfile()) loadChildSkills();
  if (session) {
    const same = appState.sessions.find((s) => s.id === session.record.id);
    if (same) session.record = same;
    else appState.sessions.push(session.record);
  }
});

window.addEventListener('DOMContentLoaded', init);
