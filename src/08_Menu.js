// 08_Menu.gs

// ==============================================
// TEMPLATE MENU
// ==============================================

function onOpen() {
  // Small delay to let library load
  Utilities.sleep(500);

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  // Check library status (from LibraryChecker)
  if (typeof LibraryChecker !== 'undefined') {
    const status = LibraryChecker.checkStatus();

    // Update global flags if needed
    if (status.libraryExists && status.isObject && typeof TEMPLATE_READY !== 'undefined') {
      TEMPLATE_READY.library = true;
    }

    if (status.version && typeof APP_VERSION !== 'undefined') {
      APP_VERSION = status.version;
    }

    // Clear check flag
    try {
      props.deleteProperty('CHECK_LIBRARY');
    } catch (e) {}

    console.log('📚 Library status:', status.libraryExists ? 'connected' : 'disconnected');
  }

  // Show welcome message on first open (from original menu)
  const firstOpen = props.getProperty('firstOpen');

  if (!firstOpen) {
    // SAFETY CHECK for tests
    if (typeof TemplateTests !== 'undefined') {
      TemplateTests.testLibraryConnection();
    }

    ui.alert(
      '👋 Welcome to UNZA Geology Tracker!',
      'This is a template spreadsheet.\n\n' +
        (GeologyLib
          ? '✅ Library connected successfully!\n\n'
          : '⚠️ Please check library connection\n\n') +
        'To get started:\n' +
        '1. Go to File → Make a copy to create your own version\n' +
        '2. In your copy, go to System → Initialize System\n' +
        '3. Start tracking your geology degree!\n\n' +
        'Need help? Click Help in the menu.',
      ui.ButtonSet.OK
    );
    props.setProperty('firstOpen', 'false');
  }

  // Create the menu
  if (typeof TemplateMenu !== 'undefined' && TemplateMenu.createFullMenu) {
    TemplateMenu.createFullMenu();
    console.log('✅ Menu created successfully');
  } else {
    console.error('❌ TemplateMenu not available');
    ui.alert(
      '⚠️ Menu Error',
      'TemplateMenu not loaded. Please refresh the spreadsheet.',
      ui.ButtonSet.OK
    );
  }
}

const TemplateMenu = {
  createFullMenu: function () {
    const ui = SpreadsheetApp.getUi();

    ui.createMenu('⛏️ UNZA Geology Tracker')
      .addItem('📊 My Dashboard', 'TemplateWrappers.showUNZADashboard')
      .addItem('📈 My GPA', 'TemplateWrappers.showGPADetails')
      .addItem('👤 My Profile', 'TemplateWrappers.showProfileEditor')
      .addItem('👁️ View Profile', 'TemplateWrappers.viewProfile')
      .addItem('🎓 Program Requirements', 'TemplateWrappers.showProgramRequirements')
      .addItem('🎓 Graduation Status', 'TemplateWrappers.checkGraduationReadiness')
      .addSeparator()
      .addSubMenu(
        ui
          .createMenu('📚 Courses')
          .addItem('👁️ View All Courses', 'TemplateWrappers.viewAllCourses')
          .addItem('➕ Add Course', 'TemplateWrappers.addCourse')
          .addSeparator()
          .addItem('📝 View Assessments', 'TemplateWrappers.viewAssessments')
          .addItem('➕ Add Assessment', 'TemplateWrappers.addAssessment')
          .addItem('📊 Course Progress', 'TemplateWrappers.showCourseProgress')
      )
      .addSubMenu(
        ui
          .createMenu('📊 Grades')
          .addItem('📈 View My Grades', 'TemplateWrappers.viewGrades')
          .addItem('✏️ Enter Grades', 'TemplateWrappers.enterGrades')
      )
      .addSubMenu(
        ui
          .createMenu('🛡️ Certifications')
          .addItem('👁️ View All', 'TemplateWrappers.viewCertifications')
          .addItem('➕ Add Certification', 'TemplateWrappers.addCertification')
          .addSeparator()
          .addItem('⏰ Expiry Alerts', 'TemplateWrappers.checkCertExpiry')
      )
      .addSubMenu(
        ui
          .createMenu('⛏️ Industrial Training')
          .addItem('👁️ View All', 'TemplateWrappers.viewTraining')
          .addItem('➕ Add Internship', 'TemplateWrappers.addTraining')
          .addItem('⏱️ Track Hours', 'TemplateWrappers.trackTrainingHours')
      )
      .addSubMenu(
        ui
          .createMenu('💰 Finances')
          .addItem('👁️ View Expenses', 'TemplateWrappers.viewExpenses')
          .addItem('➕ Add Expense', 'TemplateWrappers.addExpense')
          .addSeparator()
          .addItem('📊 Spending Analysis', 'TemplateWrappers.spendingAnalysis')
          .addItem('💵 Fee Structure', 'TemplateLocal.viewFeeStructure')
      )
      .addSubMenu(
        ui
          .createMenu('📅 Schedule')
          .addItem('📅 Today', 'TemplateWrappers.showTodaysSchedule')
          .addItem('📆 This Week', 'TemplateWrappers.showWeeklySchedule')
          .addItem('📋 Full Timetable', 'TemplateWrappers.viewFullTimetable')
          .addItem('⏰ Upcoming Deadlines', 'TemplateWrappers.showUpcomingDeadlines')
          .addSeparator()
          .addItem('📚 Study Sessions', 'TemplateWrappers.viewStudySessions')
          .addItem('➕ Add Study Session', 'TemplateWrappers.addStudySession')
          .addItem('📝 Add Due Date', 'TemplateWrappers.addDueDate')
      )
      .addSubMenu(
        ui
          .createMenu('📄 Documents')
          .addItem('📸 Upload', 'TemplateWrappers.uploadScript')
          .addItem('📁 Open Drive Folder', 'TemplateWrappers.openFolders')
          .addItem('🔍 Search', 'TemplateWrappers.searchDocuments')
      )
      .addSubMenu(
        ui
          .createMenu('📊 Reports')
          .addItem('📑 Generate Report', 'TemplateWrappers.createUNZAReport')
          .addItem('📧 Email Report', 'TemplateWrappers.emailProgressReport')
      )
      .addSeparator()
      .addSubMenu(
        ui
          .createMenu('⚙️ System')
          .addItem('🚀 Initialize System', 'TemplateWrappers.initializeCompleteSystem')
          .addSeparator()
          .addItem('🧹 Soft Reset', 'TemplateWrappers.softReset')
          .addItem('💣 Nuke System', 'TemplateWrappers.nukeSystem')
          .addSeparator()
          .addItem('👁️ Show All Hidden Tables', 'TemplateWrappers.showHiddenTables')
          .addItem('👁️‍🗨️ Hide All Database Tables', 'TemplateWrappers.hideDatabaseTables')
          .addItem('📊 View Table Statistics', 'TemplateWrappers.showNormalizedTables')
      )
      .addSeparator()
      .addSubMenu(
        ui
          .createMenu('🧪 Testing')
          .addItem('🔗 Test Library Connection', 'TemplateTests.testLibraryConnection')
          .addItem('🔍 Force Library Check', 'forceLibraryCheck')
          .addItem('📋 Run All Template Tests', 'TemplateTests.runAllTemplateTests')
          .addItem('🧪 Test Wrappers', 'TemplateTests.testWrappers')
          .addItem('👤 Test Profile Wrappers', 'TemplateTests.testProfileWrappers')
          .addItem('🔧 Test Local Functions', 'TemplateTests.testLocalFunctions')
      )
      .addSeparator()
      .addItem('📍 Version Info', 'showVersion')
      .addItem('🔄 Check Compatibility', 'checkVersionCompatibility')
      .addItem('📊 Changelog', 'TemplateWrappers.viewChangelog')
      .addItem('❓ Help', 'TemplateLocal.showHelp')
      .addToUi();
  },
};

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.menu = true;
}
