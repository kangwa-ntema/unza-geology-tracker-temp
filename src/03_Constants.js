// 03_Constants.gs

// ==============================================
// TEMPLATE CONSTANTS - LOADS AFTER CONFIG
// ==============================================

const _APP_VERSION = typeof APP_VERSION !== 'undefined' ? APP_VERSION : 'unknown';
const _LIBRARY_ID = typeof LIBRARY_ID !== 'undefined' ? LIBRARY_ID : 'not set';

const TEMPLATE_CONSTANTS = {
  SUPPORT_EMAIL: 'support@unza.edu.zm',
  DOCS_URL: 'https://unza.edu.zm/geology-tracker',
  MESSAGES: {
    WELCOME: '👋 Welcome to UNZA Geology Tracker!',
    NO_LIBRARY: '⚠️ Library not connected. Please check your configuration.',
    INIT_NEEDED: 'Please initialize the system first (System → Initialize System)',
    LOADING: '⏳ Loading template modules...',
  },
  COLORS: {
    PRIMARY: '#1a73e8',
    SUCCESS: '#0f9d58',
    WARNING: '#f4b400',
    DANGER: '#d93025',
  },
  VERSION: _APP_VERSION,
  LIBRARY_ID: _LIBRARY_ID,
};

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.constants = true;
}
