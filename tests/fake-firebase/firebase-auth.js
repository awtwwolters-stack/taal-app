import { projectOf, alive } from './firebase-app.js';

// The same account number in every project: the hardest case for keeping the apps apart.
const USER = { uid: 'nep-gezin', email: 'test@example.invalid' };

function setUser(auth, user) {
  const project = projectOf(auth.project);
  project.user = user;
  project.authListeners.filter(alive).forEach((listener) => listener.call(user));
}

export function getAuth(app) {
  return { project: app.project, get currentUser() { return projectOf(app.project).user; } };
}

export function onAuthStateChanged(auth, call) {
  const project = projectOf(auth.project);
  project.authListeners.push({ page: window, call });
  setTimeout(() => call(project.user), 0);
}

export class GoogleAuthProvider {
  setCustomParameters() {}
}

export async function signInWithPopup(auth) {
  setUser(auth, USER);
}

export async function signOut(auth) {
  setUser(auth, null);
}
