// 04_Utils.gs

// ==============================================
// UTILITY FUNCTIONS - Safe calling and error handling
// ==============================================

// Safe reference to library ID from constants
const LIB_ID =
  typeof TEMPLATE_CONSTANTS !== 'undefined' ? TEMPLATE_CONSTANTS.LIBRARY_ID : 'NOT SET';

const TemplateUtils = {
  isReady: function () {
    return (
      typeof TEMPLATE_READY !== 'undefined' && TEMPLATE_READY.config && TEMPLATE_READY.constants
    );
  },

  safeCall: function (functionName, ...args) {
    if (!this.isReady()) {
      console.error('Template not fully loaded yet');
      return null;
    }

    try {
      if (!GeologyLib) {
        this.showLibraryNotLoadedError();
        return null;
      }

      if (typeof GeologyLib[functionName] === 'function') {
        return GeologyLib[functionName](...args);
      } else {
        console.error(`Function ${functionName} not found in library`);
        this.showFunctionError(functionName);
        return null;
      }
    } catch (e) {
      console.error(`Error calling ${functionName}: ${e.toString()}`);
      this.showLibraryError(functionName, e);
      return null;
    }
  },

  showLibraryNotLoadedError: function () {
    const ui = SpreadsheetApp.getUi();
    ui.alert(
      '⚠️ Library Not Loaded',
      'The Geology Tracker library is not loaded.\n\n' +
        'Please check:\n' +
        '1. Your LIBRARY_ID is correct in 01_Config.gs\n' +
        '2. The library script is saved and accessible\n' +
        '3. You have proper permissions\n\n' +
        `Current LIBRARY_ID: ${LIB_ID}`,
      ui.ButtonSet.OK
    );
  },

  showFunctionError: function (functionName) {
    const ui = SpreadsheetApp.getUi();
    ui.alert(
      '⚠️ Function Not Available',
      `The function "${functionName}" is not available in the library.\n\n` +
        'This may be due to:\n' +
        '• Outdated library version\n' +
        '• Missing library files\n' +
        '• Incorrect library ID\n\n' +
        'Please contact your administrator.',
      ui.ButtonSet.OK
    );
  },

  showLibraryError: function (functionName, error) {
    const ui = SpreadsheetApp.getUi();
    ui.alert(
      '⚠️ Library Error',
      `Error calling ${functionName}:\n\n${error.toString()}\n\n` +
        'Please check your library connection.',
      ui.ButtonSet.OK
    );
  },

  isLibraryAvailable: function () {
    return !!(GeologyLib && Object.keys(GeologyLib).length > 0);
  },

  getLibraryStatus: function () {
    if (!GeologyLib) {
      return { connected: false, reason: 'Library object not found' };
    }

    try {
      if (typeof GeologyLib.getVersionInfo === 'function') {
        const version = GeologyLib.getVersionInfo();
        return {
          connected: true,
          version: version,
          message: `Connected to ${version}`,
        };
      } else {
        return {
          connected: false,
          reason: 'Library functions not accessible',
        };
      }
    } catch (e) {
      return {
        connected: false,
        reason: e.toString(),
      };
    }
  },
};

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.utils = true;
}
