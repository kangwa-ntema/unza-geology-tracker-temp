// 10_LibraryChecker.gs

// ==============================================
// LIBRARY CHECKER - Ensures library is properly loaded
// Run this to verify and fix library connection issues
// ==============================================

/**
 * Comprehensive library checker and debugger
 * Use this to diagnose and fix library connection problems
 */
const LibraryChecker = {
  /**
   * Main function to check library status
   * Returns detailed information about the library connection
   */
  checkStatus: function () {
    console.log('🔍 LIBRARY CHECKER - Starting diagnostic...');

    const result = {
      timestamp: new Date().toISOString(),
      libraryExists: false,
      libraryType: null,
      isObject: false,
      hasFunctions: false,
      functionCount: 0,
      sampleFunctions: [],
      version: null,
      versionMethod: null,
      errors: [],
      warnings: [],
    };

    // Check if GeologyLib exists at all
    try {
      result.libraryExists = typeof GeologyLib !== 'undefined';
      console.log(`  • GeologyLib exists: ${result.libraryExists}`);
    } catch (e) {
      result.errors.push(`Error checking existence: ${e.message}`);
    }

    if (!result.libraryExists) {
      result.warnings.push('GeologyLib is not defined - library not loaded');
      return result;
    }

    // Check type of GeologyLib
    try {
      result.libraryType = typeof GeologyLib;
      result.isObject = GeologyLib !== null && typeof GeologyLib === 'object';
      console.log(`  • Type: ${result.libraryType}`);
      console.log(`  • Is object: ${result.isObject}`);
    } catch (e) {
      result.errors.push(`Error checking type: ${e.message}`);
    }

    if (!result.isObject) {
      result.warnings.push(
        `GeologyLib is a ${result.libraryType}, not an object - library not loaded properly`
      );
      return result;
    }

    // Count functions
    try {
      const keys = Object.keys(GeologyLib);
      const functions = keys.filter((key) => typeof GeologyLib[key] === 'function');
      result.functionCount = functions.length;
      result.hasFunctions = functions.length > 0;
      result.sampleFunctions = functions.slice(0, 10);

      console.log(`  • Total keys: ${keys.length}`);
      console.log(`  • Functions: ${functions.length}`);

      if (functions.length > 0) {
        console.log(`  • Sample: ${functions.slice(0, 5).join(', ')}`);
      }
    } catch (e) {
      result.errors.push(`Error counting functions: ${e.message}`);
    }

    // Try to get version
    const versionResult = this.getVersion();
    result.version = versionResult.version;
    result.versionMethod = versionResult.method;

    if (versionResult.success) {
      console.log(`  • Version: ${versionResult.version} (via ${versionResult.method})`);
    } else {
      console.log(`  • Version: not available`);
      result.warnings.push('Could not determine library version');
    }

    console.log('✅ Library check complete');
    return result;
  },

  /**
   * Try multiple methods to get library version
   */
  getVersion: function () {
    const result = {
      success: false,
      version: null,
      method: null,
      error: null,
    };

    if (!GeologyLib || typeof GeologyLib !== 'object') {
      result.error = 'Library not available';
      return result;
    }

    // Method 1: getVersionInfo()
    if (typeof GeologyLib.getVersionInfo === 'function') {
      try {
        const versionInfo = GeologyLib.getVersionInfo();
        const versionMatch = versionInfo.match(/v(\d+\.\d+\.\d+)/);
        if (versionMatch) {
          result.success = true;
          result.version = versionMatch[1];
          result.method = 'getVersionInfo';
          return result;
        }
      } catch (e) {
        // Ignore, try next method
      }
    }

    // Method 2: APP_VERSION property
    if (GeologyLib.APP_VERSION) {
      result.success = true;
      result.version = GeologyLib.APP_VERSION;
      result.method = 'APP_VERSION';
      return result;
    }

    // Method 3: CONFIG
    if (GeologyLib.CONFIG && GeologyLib.CONFIG.version) {
      result.success = true;
      result.version = GeologyLib.CONFIG.version;
      result.method = 'CONFIG';
      return result;
    }

    result.error = 'No version info available';
    return result;
  },

  /**
   * Force reload the library status and update global variables
   */
  forceReload: function () {
    console.log('🔄 Forcing library reload...');

    const status = this.checkStatus();

    // Update TEMPLATE_READY if it exists
    if (typeof TEMPLATE_READY !== 'undefined' && status.libraryExists && status.isObject) {
      TEMPLATE_READY.library = true;
      console.log('  • Updated TEMPLATE_READY.library = true');
    }

    // Update APP_VERSION if we got a version
    if (status.version && typeof APP_VERSION !== 'undefined') {
      APP_VERSION = status.version;
      console.log(`  • Updated APP_VERSION = ${status.version}`);
    }

    // Clear the check flag
    try {
      PropertiesService.getScriptProperties().deleteProperty('CHECK_LIBRARY');
      console.log('  • Cleared CHECK_LIBRARY property');
    } catch (e) {
      console.log('  • Could not clear property');
    }

    console.log('✅ Reload complete');
    return status;
  },

  /**
   * Display library status in a user-friendly dialog
   */
  showStatus: function () {
    const ui = SpreadsheetApp.getUi();
    const status = this.forceReload();

    let message = '🔍 LIBRARY CONNECTION DIAGNOSTIC\n\n';
    message += `📊 Status as of: ${new Date().toLocaleTimeString()}\n\n`;

    // Library existence
    message += `📚 Library exists: ${status.libraryExists ? '✅ YES' : '❌ NO'}\n`;

    if (status.libraryExists) {
      message += `📦 Type: ${status.libraryType}\n`;
      message += `🔧 Is object: ${status.isObject ? '✅ YES' : '❌ NO'}\n`;

      if (status.isObject) {
        message += `\n📋 FUNCTIONS:\n`;
        message += `  • Total functions: ${status.functionCount}\n`;

        if (status.functionCount > 0) {
          message += `  • Sample: ${status.sampleFunctions.slice(0, 5).join(', ')}\n`;
          if (status.sampleFunctions.length > 5) {
            message += `  • ... and ${status.functionCount - 5} more\n`;
          }
        } else {
          message += `  • ⚠️ No functions found!\n`;
        }

        message += `\n🔢 VERSION:\n`;
        if (status.version) {
          message += `  • Version: v${status.version}\n`;
          message += `  • Method: ${status.versionMethod}\n`;
        } else {
          message += `  • ⚠️ Could not determine version\n`;
        }
      }
    }

    // Warnings
    if (status.warnings.length > 0) {
      message += `\n⚠️ WARNINGS:\n`;
      status.warnings.forEach((w) => (message += `  • ${w}\n`));
    }

    // Errors
    if (status.errors.length > 0) {
      message += `\n❌ ERRORS:\n`;
      status.errors.forEach((e) => (message += `  • ${e}\n`));
    }

    // Recommendations
    message += `\n📌 RECOMMENDATIONS:\n`;

    if (!status.libraryExists) {
      message += `  • Add library in Apps Script → Libraries\n`;
      message += `  • Script ID: 1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2\n`;
      message += `  • Identifier: GeologyLib\n`;
      message += `  • Select latest version\n`;
    } else if (!status.isObject) {
      message += `  • Library loaded as string, not object\n`;
      message += `  • Remove any code that does: GeologyLib = LIBRARY_ID\n`;
      message += `  • Let Apps Script create the object automatically\n`;
    } else if (status.functionCount === 0) {
      message += `  • Library has no functions - check library project\n`;
      message += `  • Make sure library has saved versions\n`;
      message += `  • Try selecting a different version\n`;
    } else if (!status.version) {
      message += `  • Library connected but version unknown\n`;
      message += `  • This is OK - functions should still work\n`;
    } else {
      message += `  • ✅ Library is properly connected!\n`;
      message += `  • You can now use all library functions\n`;
    }

    ui.alert(message);
  },

  /**
   * Quick fix attempt - tries to resolve common issues
   */
  quickFix: function () {
    const ui = SpreadsheetApp.getUi();
    console.log('🔧 Attempting quick fix...');

    // Remove any stored properties that might cause issues
    try {
      PropertiesService.getScriptProperties().deleteProperty('CHECK_LIBRARY');
      console.log('  • Cleared CHECK_LIBRARY property');
    } catch (e) {}

    // Try to refresh the library object
    const status = this.checkStatus();

    if (!status.libraryExists) {
      ui.alert(
        '❌ Cannot Fix Automatically',
        'Please add the library manually:\n\n' +
          '1. Go to Extensions → Apps Script\n' +
          '2. Click "Libraries" in left sidebar\n' +
          '3. Add Library ID: 1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2\n' +
          '4. Set Identifier to: GeologyLib\n' +
          '5. Select the latest version\n' +
          '6. Click Add\n' +
          '7. Save and refresh',
        ui.ButtonSet.OK
      );
      return;
    }

    if (!status.isObject) {
      ui.alert(
        '❌ Library Loaded Incorrectly',
        'GeologyLib is a string, not an object.\n\n' +
          'Check your 01_Config.gs file and REMOVE any line that says:\n' +
          'GeologyLib = LIBRARY_ID;\n\n' +
          'The library should be loaded automatically by Apps Script.',
        ui.ButtonSet.OK
      );
      return;
    }

    if (status.functionCount === 0) {
      ui.alert(
        '⚠️ Library Has No Functions',
        'The library exists but has no functions.\n\n' +
          'Please check:\n' +
          '1. Open the library project\n' +
          '2. Go to File → Manage Versions\n' +
          '3. Save a new version\n' +
          '4. In this template, select that version\n' +
          '5. Save and refresh',
        ui.ButtonSet.OK
      );
      return;
    }

    // If we got here, everything is probably fine
    ui.alert(
      '✅ Library Looks Good!',
      `Library connected with ${status.functionCount} functions.\n` +
        `Version: ${status.version || 'unknown'}\n\n` +
        `You can now use all library features!`,
      ui.ButtonSet.OK
    );
  },
};

// ==============================================
// GLOBAL FUNCTIONS - Call these from menu
// ==============================================

/**
 * Show library diagnostic information
 */
function showLibraryDiagnostic() {
  LibraryChecker.showStatus();
}

/**
 * Attempt to fix common library issues
 */
function fixLibraryConnection() {
  LibraryChecker.quickFix();
}

/**
 * Force a library reload check
 */
function forceLibraryReload() {
  const status = LibraryChecker.forceReload();
  const ui = SpreadsheetApp.getUi();

  if (status.libraryExists && status.isObject && status.functionCount > 0) {
    ui.alert(
      '✅ Library Reloaded',
      `Library successfully connected!\n` +
        `• Functions: ${status.functionCount}\n` +
        `• Version: ${status.version || 'unknown'}`,
      ui.ButtonSet.OK
    );
  } else {
    ui.alert(
      '⚠️ Library Still Not Connected',
      'Run "Show Library Diagnostic" for details.',
      ui.ButtonSet.OK
    );
  }
}
