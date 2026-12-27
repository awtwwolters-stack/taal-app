// Firebase web config for cloud sync between iPads (js/cloud.js). null = sync off: the app then
// works on each iPad separately. On since step 8 of the BACKLOG (decision T6).
// Only the config of this app's OWN Firebase project, never the Reken App's (cloudConfigProblem in
// js/utils.js refuses that one, and tests/check_code.py checks it). The config itself is no secret:
// the rules in firestore.rules protect the data.
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD8i3FTVbN7ZqHsbTVIas9oJWiHMmx5JBw',
  authDomain: 'taal-app-836f4.firebaseapp.com',
  projectId: 'taal-app-836f4',
  storageBucket: 'taal-app-836f4.firebasestorage.app',
  messagingSenderId: '621186640177',
  appId: '1:621186640177:web:5497cb153d5b4dd04fe810'
};
