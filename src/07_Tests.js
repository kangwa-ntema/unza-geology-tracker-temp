// 07_Tests.gs

// ==============================================
// TEMPLATE TEST SUITE - WITH CONSOLE LOGS AND ERROR HANDLING
// ==============================================

const TemplateTests = {
  /**
   * Run all template tests with console logging
   */
  runAllTemplateTests: function () {
    console.log('🔬 STARTING TEMPLATE TEST SUITE');
    console.log('================================');

    let results = {
      passed: 0,
      failed: 0,
      total: 0,
      details: [],
    };

    console.log('\n📋 Running test suites...');

    this.testLibraryConnection(results);
    this.testWrappers(results);
    this.testLocalFunctions(results);
    this.testUtils(results);
    this.testMenuStructure(results);
    this.testVersionConsistency(results);
    this.testProfileWrappers(results);

    console.log('\n================================');
    console.log(
      `📊 FINAL RESULTS: ${results.passed}/${results.total} passed (${Math.round((results.passed / results.total) * 100)}%)`
    );
    console.log('================================');

    this.showResults(results);
  },

  /**
   * Test library connection with detailed logging
   */
  testLibraryConnection: function (results) {
    console.log('\n🔗 Testing LIBRARY CONNECTION...');

    if (!results) {
      // Direct call from menu
      const ui = SpreadsheetApp.getUi();
      console.log('  Direct menu call - checking library status');

      const status = TemplateUtils.getLibraryStatus();
      console.log(`  Status: ${status.connected ? '✅ Connected' : '❌ Not connected'}`);

      if (status.connected) {
        console.log(`  Message: ${status.message}`);
        ui.alert(
          '✅ LIBRARY CONNECTION SUCCESSFUL',
          `${status.message}\n\nLibrary is properly connected!`,
          ui.ButtonSet.OK
        );
      } else {
        console.error(`  Error: ${status.reason}`);
        ui.alert(
          '❌ LIBRARY CONNECTION FAILED',
          `Error: ${status.reason}\n\n` +
            `Troubleshooting:\n` +
            `1. Go to Extensions → Apps Script\n` +
            `2. Click "Libraries" in left sidebar\n` +
            `3. Verify Identifier is: GeologyLib\n` +
            `4. Select a specific version (not HEAD)\n` +
            `5. Click Save\n` +
            `6. Refresh this spreadsheet`,
          ui.ButtonSet.OK
        );
      }
      return;
    }

    // Called from test suite
    results.total++;
    console.log(`  Test #${results.total}: Library connection...`);

    try {
      // First check if TemplateUtils exists
      if (typeof TemplateUtils === 'undefined') {
        throw new Error('TemplateUtils not loaded');
      }

      const status = TemplateUtils.getLibraryStatus();
      console.log(`    Library found: ${status.connected}`);

      if (status.connected) {
        console.log(`    Version: ${status.version}`);
        results.passed++;
        results.details.push(`✅ LIBRARY: Connected - ${status.message}`);
      } else {
        throw new Error(status.reason || 'Not connected');
      }
    } catch (e) {
      console.error(`    ✗ Failed: ${e.message}`);
      results.failed++;
      results.details.push(`❌ LIBRARY: ${e.message}`);
    }
  },

  /**
   * Test all wrapper functions with logging
   */
  testWrappers: function (results) {
    console.log('\n📦 Testing WRAPPER functions...');

    if (!results) {
      // Direct call from menu
      console.log('  Direct menu call - testing all wrappers');
      let wrapperResults = { passed: 0, failed: 0, total: 0, details: [] };
      this._testWrappersInternal(wrapperResults);
      this.showResults(wrapperResults, 'WRAPPER TEST RESULTS');
      return;
    }

    // Called from test suite
    this._testWrappersInternal(results);
  },

  /**
   * Internal wrapper testing with logging
   */
  _testWrappersInternal: function (results) {
    const wrapperFunctions = [
      'showUNZADashboard',
      'showGPADetails',
      'showProgramRequirements',
      'checkGraduationReadiness',
      'viewAllCourses',
      'addCourse',
      'viewAssessments',
      'addAssessment',
      'showCourseProgress',
      'viewGrades',
      'enterGrades',
      'viewCertifications',
      'addCertification',
      'checkCertExpiry',
      'viewTraining',
      'addTraining',
      'trackTrainingHours',
      'viewExpenses',
      'addExpense',
      'spendingAnalysis',
      'showTodaysSchedule',
      'showWeeklySchedule',
      'viewFullTimetable',
      'showUpcomingDeadlines',
      'viewStudySessions',
      'addStudySession',
      'addDueDate',
      'uploadScript',
      'openFolders',
      'searchDocuments',
      'createUNZAReport',
      'emailProgressReport',
      'initializeCompleteSystem',
      'softReset',
      'nukeSystem',
      'showHiddenTables',
      'hideDatabaseTables',
      'showNormalizedTables',
      'viewChangelog',
    ];

    console.log(`  Testing ${wrapperFunctions.length} wrapper functions...`);
    let tested = 0;

    wrapperFunctions.forEach((funcName) => {
      results.total++;
      tested++;

      try {
        // Check if the function exists in TemplateWrappers
        const existsInWrappers =
          TemplateWrappers && typeof TemplateWrappers[funcName] === 'function';

        // Also check if there's a global function with this name (for backwards compatibility)
        const existsAsGlobal = typeof this[funcName] === 'function';

        if (existsInWrappers) {
          console.log(`    ✓ ${funcName} found in TemplateWrappers`);
          results.passed++;
          results.details.push(`✅ WRAPPER: ${funcName} exists in TemplateWrappers`);
        } else if (existsAsGlobal) {
          console.log(`    ✓ ${funcName} found as global function`);
          results.passed++;
          results.details.push(`✅ WRAPPER: ${funcName} exists as global`);
        } else {
          throw new Error(`Wrapper ${funcName} not found in TemplateWrappers or as global`);
        }
      } catch (e) {
        console.error(`    ✗ ${funcName} missing: ${e.message}`);
        results.failed++;
        results.details.push(`❌ WRAPPER: ${funcName} - ${e.message}`);
      }
    });

    console.log(
      `  Wrapper test complete: ${results.passed - (results.total - tested)}/${tested} passed`
    );
  },

  /**
   * Test profile wrappers specifically with logging
   */
  testProfileWrappers: function (results) {
    console.log('\n👤 Testing PROFILE WRAPPERS...');

    if (!results) {
      // Direct call from menu
      console.log('  Direct menu call - testing profile wrappers');
      let profileResults = { passed: 0, failed: 0, total: 0, details: [] };
      this._testProfileWrappersInternal(profileResults);
      this.showResults(profileResults, 'PROFILE WRAPPER TEST RESULTS');
      return;
    }

    // Called from test suite
    this._testProfileWrappersInternal(results);
  },

  /**
   * Internal profile wrapper testing with logging
   */
  _testProfileWrappersInternal: function (results) {
    const profileFunctions = [
      'showProfileEditor',
      'viewProfile',
      'getProfileSummary',
      'testProfileSystem',
    ];

    console.log(`  Testing ${profileFunctions.length} profile wrappers...`);

    profileFunctions.forEach((funcName) => {
      results.total++;

      try {
        if (TemplateWrappers && TemplateWrappers[funcName]) {
          console.log(`    ✓ ${funcName} found`);
          results.passed++;
          results.details.push(`✅ PROFILE WRAPPER: ${funcName} exists`);
        } else {
          throw new Error(`Profile wrapper ${funcName} not found`);
        }
      } catch (e) {
        console.error(`    ✗ ${funcName} missing: ${e.message}`);
        results.failed++;
        results.details.push(`❌ PROFILE WRAPPER: ${funcName} - ${e.message}`);
      }
    });
  },

  /**
   * Test local functions with logging
   */
  testLocalFunctions: function (results) {
    console.log('\n🏠 Testing LOCAL functions...');

    if (!results) {
      // Direct call from menu
      console.log('  Direct menu call - testing local functions');
      let localResults = { passed: 0, failed: 0, total: 0, details: [] };
      this._testLocalFunctionsInternal(localResults);
      this.showResults(localResults, 'LOCAL FUNCTIONS TEST RESULTS');
      return;
    }

    // Called from test suite
    this._testLocalFunctionsInternal(results);
  },

  /**
   * Internal local functions testing with logging
   */
  _testLocalFunctionsInternal: function (results) {
    const localFunctions = ['viewFeeStructure', 'showHelp', 'showVersion'];

    console.log(`  Testing ${localFunctions.length} local functions...`);

    localFunctions.forEach((funcName) => {
      results.total++;

      try {
        // First check if TemplateLocal exists
        if (typeof TemplateLocal === 'undefined') {
          throw new Error('TemplateLocal object not found');
        }

        if (typeof TemplateLocal[funcName] === 'function') {
          console.log(`    ✓ ${funcName} found in TemplateLocal`);
          results.passed++;
          results.details.push(`✅ LOCAL: ${funcName} exists in TemplateLocal`);
        } else {
          throw new Error(`Local function ${funcName} not found in TemplateLocal`);
        }
      } catch (e) {
        console.error(`    ✗ ${funcName} missing: ${e.message}`);
        results.failed++;
        results.details.push(`❌ LOCAL: ${funcName} - ${e.message}`);
      }
    });
  },

  /**
   * Test utility functions with logging
   */
  testUtils: function (results) {
    console.log('\n🔧 Testing UTILITY functions...');

    results.total++;

    try {
      // Check if TemplateUtils exists
      if (typeof TemplateUtils === 'undefined') {
        throw new Error('TemplateUtils object not found');
      }

      const utilFunctions = ['safeCall', 'isLibraryAvailable', 'getLibraryStatus'];
      let workingCount = 0;
      let missing = [];

      utilFunctions.forEach((f) => {
        if (typeof TemplateUtils[f] === 'function') {
          workingCount++;
          console.log(`    ✓ ${f} available`);
        } else {
          missing.push(f);
          console.warn(`    ⚠️ ${f} missing`);
        }
      });

      if (workingCount === utilFunctions.length) {
        console.log(`    All ${utilFunctions.length} utilities available`);
        results.passed++;
        results.details.push(`✅ UTILS: All utility functions available`);
      } else {
        throw new Error(
          `Only ${workingCount}/${utilFunctions.length} utilities available: ${missing.join(', ')}`
        );
      }
    } catch (e) {
      console.error(`    ✗ Utils test failed: ${e.message}`);
      results.failed++;
      results.details.push(`❌ UTILS: ${e.message}`);
    }
  },

  /**
   * Test menu structure with logging
   */
  testMenuStructure: function (results) {
    console.log('\n📋 Testing MENU structure...');

    results.total++;

    try {
      if (typeof TemplateMenu === 'undefined') {
        throw new Error('TemplateMenu object not found');
      }

      if (typeof TemplateMenu.createFullMenu === 'function') {
        console.log(`    ✓ TemplateMenu.createFullMenu exists`);
        results.passed++;
        results.details.push(`✅ MENU: Menu structure correct`);
      } else {
        throw new Error('createFullMenu function missing');
      }
    } catch (e) {
      console.error(`    ✗ Menu test failed: ${e.message}`);
      results.failed++;
      results.details.push(`❌ MENU: ${e.message}`);
    }
  },

  /**
   * Test version consistency with logging
   */
  testVersionConsistency: function (results) {
    console.log('\n📌 Testing VERSION consistency...');

    results.total++;

    try {
      if (!APP_VERSION) {
        throw new Error('APP_VERSION not defined');
      }
      console.log(`    Template version: v${APP_VERSION}`);

      // Check if TemplateUtils exists for library status
      let libVersion = 'unknown';
      let connected = false;

      if (typeof TemplateUtils !== 'undefined') {
        const status = TemplateUtils.getLibraryStatus();
        connected = status.connected;
        if (connected) {
          // Extract version from status message
          const versionMatch = status.message.match(/v(\d+\.\d+\.\d+)/);
          libVersion = versionMatch ? versionMatch[1] : 'unknown';
          console.log(`    Library version: v${libVersion}`);
          console.log(`    Sync status: ✅ Connected`);
          results.details.push(`✅ VERSION: Template v${APP_VERSION} | Library v${libVersion}`);
        } else {
          console.log(`    Library: Not connected`);
          console.log(`    Sync status: ⚠️ Disconnected`);
          results.details.push(`⚠️ VERSION: Template v${APP_VERSION} (Library not connected)`);
        }
      } else {
        console.log(`    TemplateUtils not available, cannot check library`);
        results.details.push(`⚠️ VERSION: Template v${APP_VERSION} (Utils not loaded)`);
      }

      results.passed++;
    } catch (e) {
      console.error(`    ✗ Version test failed: ${e.message}`);
      results.failed++;
      results.details.push(`❌ VERSION: ${e.message}`);
    }
  },

  /**
   * Show test results with enhanced formatting
   */
  showResults: function (results, title = 'TEMPLATE TEST RESULTS') {
    const ui = SpreadsheetApp.getUi();

    const percentage = results.total > 0 ? Math.round((results.passed / results.total) * 100) : 0;

    // Create progress bar
    const barLength = 30;
    const filled = Math.round((percentage / 100) * barLength);
    const bar = '█'.repeat(filled) + '░'.repeat(barLength - filled);

    let message = `📋 ${title}\n\n`;
    message += `${bar} ${percentage}%\n\n`;
    message += `✅ Passed: ${results.passed}\n`;
    message += `❌ Failed: ${results.failed}\n`;
    message += `📊 Total:  ${results.total}\n\n`;

    // Log results to console as well
    console.log(`\n📋 ${title}`);
    console.log(`${bar} ${percentage}%`);
    console.log(`✅ Passed: ${results.passed}`);
    console.log(`❌ Failed: ${results.failed}`);
    console.log(`📊 Total: ${results.total}`);

    // Show library connection status prominently
    const libTest = results.details.find((d) => d.includes('LIBRARY:'));
    if (libTest) {
      message += '🔗 ' + libTest + '\n\n';
      console.log('🔗 ' + libTest);
    }

    // Show failed tests
    const failed = results.details.filter((d) => d.includes('❌'));
    if (failed.length > 0) {
      message += '🔴 FAILED:\n';
      console.log('\n🔴 FAILED:');
      failed.forEach((f) => {
        message += '  ' + f + '\n';
        console.log('  ' + f);
      });
      message += '\n';
    }

    // Show passed summary
    const passed = results.details.filter((d) => d.includes('✅'));
    message += `🟢 Passed: ${passed.length} tests\n`;
    console.log(`\n🟢 Passed: ${passed.length} tests`);

    // Add recommendations if there are failures
    if (failed.length > 0) {
      message += '\n📌 RECOMMENDATIONS:\n';
      console.log('\n📌 RECOMMENDATIONS:');

      if (failed.some((f) => f.includes('LIBRARY'))) {
        message += '• Check your LIBRARY_ID in 01_Config.gs\n';
        message += '• Make sure the library script is saved\n';
        const libId =
          typeof TEMPLATE_CONSTANTS !== 'undefined' && TEMPLATE_CONSTANTS.LIBRARY_ID
            ? TEMPLATE_CONSTANTS.LIBRARY_ID
            : 'See Libraries panel';
        message += `• Library ID: ${libId}\n`;
        console.log('• Check your LIBRARY_ID in 01_Config.gs');
        console.log('• Make sure the library script is saved');
        console.log(`• Current ID: ${LIBRARY_ID}`);
      }
      if (failed.some((f) => f.includes('WRAPPER'))) {
        message += '• Some wrapper functions need to be fixed\n';
        console.log('• Some wrapper functions need to be fixed');
      }
      if (failed.some((f) => f.includes('PROFILE'))) {
        message += '• Profile wrappers missing - update 05_Wrappers.gs\n';
        console.log('• Profile wrappers missing - update 05_Wrappers.gs');
      }
      if (failed.some((f) => f.includes('UTILS'))) {
        message += '• Utility functions missing - check 04_Utils.gs\n';
        console.log('• Utility functions missing - check 04_Utils.gs');
      }
    }

    console.log('\n📋 Displaying results dialog');
    ui.alert(message);
  },
};

// Global functions for menu to call
function testLibraryConnection() {
  console.log('🔗 Running library connection test from menu');
  TemplateTests.testLibraryConnection();
}

function runAllTemplateTests() {
  console.log('🔬 Running ALL template tests from menu');
  TemplateTests.runAllTemplateTests();
}

function testWrappers() {
  console.log('📦 Running wrapper tests from menu');
  TemplateTests.testWrappers();
}

function testLocalFunctions() {
  console.log('🏠 Running local functions test from menu');
  TemplateTests.testLocalFunctions();
}

function testProfileWrappers() {
  console.log('👤 Running profile wrappers test from menu');
  TemplateTests.testProfileWrappers();
}

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.tests = true;
  console.log('✅ Template test suite loaded and ready');
}
