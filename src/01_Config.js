// 01_Config.gs

// Local edit test - [CURRENT DATE]
// Google editor Edit
// ==============================================
// TEMPLATE CONFIGURATION - SIMPLE VERSION
//===============================================

// DO NOT declare GeologyLib here - Apps Script creates it automatically
// DO NOT assign anything to GeologyLib

let APP_VERSION = 'unknown';

// Check if library exists (will be false initially)
if (typeof GeologyLib !== 'undefined' && GeologyLib) {
  console.log('✅ Library found at startup');

  if (typeof GeologyLib.getVersionInfo === 'function') {
    try {
      const versionInfo = GeologyLib.getVersionInfo();
      const versionMatch = versionInfo.match(/v(\d+\.\d+\.\d+)/);
      if (versionMatch) {
        APP_VERSION = versionMatch[1];
      }
    } catch (e) {}
  }
} else {
  console.log('⏳ Library not loaded yet - will check later');

  // Set a property to check later
  PropertiesService.getScriptProperties().setProperty('CHECK_LIBRARY', 'true');
}

// Global flag
const TEMPLATE_READY = {
  config: true,
  library: false, // Will be updated when library loads
  constants: false,
  utils: false,
  local: false,
  wrappers: false,
  tests: false,
  menu: false,
};

console.log(`Template config loaded`);
