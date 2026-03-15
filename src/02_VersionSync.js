// 02_VersionSync.gs

// ==============================================
// TEMPLATE VERSION SYNC - Gets version from library
// ==============================================

const TemplateVersion = {
  /**
   * Get version from library
   */
  getVersion: function () {
    // Try multiple methods to get version
    if (!GeologyLib) {
      return {
        success: false,
        version: 'unknown',
        message: 'Library not loaded',
      };
    }

    // Method 1: getVersionInfo()
    if (typeof GeologyLib.getVersionInfo === 'function') {
      try {
        const versionInfo = GeologyLib.getVersionInfo();
        const versionMatch = versionInfo.match(/v(\d+\.\d+\.\d+)/);
        if (versionMatch) {
          return {
            success: true,
            version: versionMatch[1],
            full: versionInfo,
            method: 'getVersionInfo',
          };
        }
      } catch (e) {
        console.log('getVersionInfo failed:', e);
      }
    }

    // Method 2: Direct APP_VERSION access
    if (GeologyLib.APP_VERSION) {
      return {
        success: true,
        version: GeologyLib.APP_VERSION,
        full: `UNZA Geology Tracker v${GeologyLib.APP_VERSION}`,
        method: 'APP_VERSION',
      };
    }

    // Method 3: CONFIG access
    if (GeologyLib.CONFIG && GeologyLib.CONFIG.version) {
      return {
        success: true,
        version: GeologyLib.CONFIG.version,
        full: `UNZA Geology Tracker v${GeologyLib.CONFIG.version}`,
        method: 'CONFIG',
      };
    }

    return {
      success: false,
      version: 'unknown',
      message: 'No version info available',
    };
  },

  /**
   * Show version info (combines template and library)
   */
  showVersion: function () {
    const ui = SpreadsheetApp.getUi();

    // Force a check now
    //checkLibraryNow();

    const libVersion = this.getVersion();

    let message = '📍 UNZA Geology Tracker\n\n';
    message += `📋 Template Version: Template System\n`;

    if (libVersion.success) {
      message += `📚 Library Version: v${libVersion.version}\n`;
      message += `🔄 Sync Status: ✅ Connected\n\n`;
      message += `${libVersion.full}`;
    } else {
      message += `📚 Library Version: Not connected\n`;
      message += `🔄 Sync Status: ❌ Not Connected\n\n`;
      message += `Library Status:\n`;
      message += `• GeologyLib exists: ${typeof GeologyLib !== 'undefined'}\n`;
      if (typeof GeologyLib !== 'undefined') {
        message += `• Type: ${typeof GeologyLib}\n`;
        message += `• Is object: ${GeologyLib !== null && typeof GeologyLib === 'object'}\n`;
      }
      message += `\nTroubleshooting:\n`;
      message += `1. Go to Extensions → Apps Script\n`;
      message += `2. Click "Libraries" in left sidebar\n`;
      message += `3. Verify Identifier is: GeologyLib\n`;
      message += `4. Select a specific version (not HEAD)\n`;
      message += `5. Click Save\n`;
      message += `6. Run "Force Library Check" from Testing menu\n`;
    }

    ui.alert(message);
  },

  /**
   * Check if template and library versions are compatible
   */
  checkCompatibility: function () {
    const libVersion = this.getVersion();

    if (!libVersion.success) {
      return {
        compatible: false,
        message: 'Cannot check compatibility - library not connected',
        libVersion: 'unknown',
        minRequired: '0.14.0',
      };
    }

    // Parse versions
    const libParts = libVersion.version.split('.').map(Number);
    const minParts = [0, 14, 0]; // Minimum required version for profile system

    // Check major version first
    if (libParts[0] !== minParts[0]) {
      return {
        compatible: libParts[0] > minParts[0],
        message:
          libParts[0] > minParts[0]
            ? 'Library major version is newer - should be compatible'
            : 'Library major version is older - may have compatibility issues',
        libVersion: libVersion.version,
        minRequired: '0.14.0',
      };
    }

    // Check minor version
    if (libParts[1] < minParts[1]) {
      return {
        compatible: false,
        message: `Library version ${libVersion.version} is older than required 0.14.0 - please update library`,
        libVersion: libVersion.version,
        minRequired: '0.14.0',
      };
    }

    return {
      compatible: true,
      message: `Library v${libVersion.version} is compatible`,
      libVersion: libVersion.version,
      minRequired: '0.14.0',
    };
  },
};

// Update the global showVersion function to use this
function showVersion() {
  TemplateVersion.showVersion();
}

// Add a compatibility check
function checkVersionCompatibility() {
  const result = TemplateVersion.checkCompatibility();
  const ui = SpreadsheetApp.getUi();

  let message = '🔄 VERSION COMPATIBILITY CHECK\n\n';
  message += `📚 Library Version: v${result.libVersion}\n`;
  message += `📋 Template Required: v${result.minRequired}\n\n`;

  if (result.compatible) {
    message += `✅ ${result.message}`;
  } else {
    message += `❌ ${result.message}\n\n`;
    message += `Please ensure your library is updated to v${result.minRequired} or later.`;
  }

  ui.alert(message);
}
