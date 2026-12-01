// Firebase web config for cloud sync between iPads (js/cloud.js). null = sync off: the app then
// works on each iPad separately. It stays null until step 8 of the BACKLOG.
// Fill in only the config of this app's OWN Firebase project, never the Reken App's
// (cloudConfigProblem in js/utils.js refuses that one). The config itself is no secret: the rules
// in firestore.rules protect the data.
window.FIREBASE_CONFIG = null;
