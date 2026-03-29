// ==============================================
// ULTRA-THIN TEMPLATE - ONE FILE
// UNZA Geology Tracker - School of Mines
// ==============================================

// NOTE: The GeologyLib variable is automatically available when the library is linked
// You DO NOT need to declare it - it's provided by Apps Script

// ==============================================
// SINGLE onOpen FUNCTION
// ==============================================
function onOpen() {
  Utilities.sleep(500);
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  // Check if library is loaded and has the expected function
  const isLibraryLoaded =
    typeof GeologyLib !== 'undefined' &&
    GeologyLib !== null &&
    typeof GeologyLib.createFullMenu === 'function';

  if (!isLibraryLoaded) {
    const LIBRARY_ID = '1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2';
    ui.alert(
      '⚠️ Library Not Found',
      'The Geology Tracker library is not linked.\n\n' +
        'Please set up the library:\n\n' +
        '1. Go to Extensions → Apps Script\n' +
        '2. Click "Libraries" in left sidebar\n' +
        '3. Add Library ID: ' +
        LIBRARY_ID +
        '\n' +
        '4. Set Identifier to: GeologyLib\n' +
        '5. Select the latest version (v0.15.5)\n' +
        '6. Click Add\n' +
        '7. Refresh this spreadsheet',
      ui.ButtonSet.OK
    );

    // Show minimal fallback menu with setup instruction
    ui.createMenu('⛏️ UNZA Geology Tracker')
      .addItem('🔧 Setup Library', 'showLibrarySetup')
      .addToUi();
    return;
  }

  // Create full menu using library
  try {
    GeologyLib.createFullMenu();
    console.log('✅ Full menu created from library');
  } catch (e) {
    console.error('❌ Failed to create menu:', e);
    ui.alert('Error', 'Failed to create menu: ' + e.toString(), ui.ButtonSet.OK);
  }

  // Show welcome message on first open
  const firstOpen = props.getProperty('firstOpen');
  if (!firstOpen) {
    ui.alert(
      '👋 Welcome to UNZA Geology Tracker!',
      'Get started by going to System → Initialize System',
      ui.ButtonSet.OK
    );
    props.setProperty('firstOpen', 'false');
  }
}

// Helper function to show library setup instructions
function showLibrarySetup() {
  const ui = SpreadsheetApp.getUi();
  const LIBRARY_ID = '1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2';
  ui.alert(
    '🔧 Library Setup Instructions',
    '1. Go to Extensions → Apps Script\n' +
      '2. Click "Libraries" in the left sidebar\n' +
      '3. Add this Library ID:\n' +
      '   ' +
      LIBRARY_ID +
      '\n' +
      '4. Set Identifier to: GeologyLib\n' +
      '5. Select the latest version (v0.15.5)\n' +
      '6. Click Add\n' +
      '7. Refresh this spreadsheet',
    ui.ButtonSet.OK
  );
}

// ==============================================
// PASSTHROUGH FUNCTIONS - All just call library
// ==============================================

// ========== DASHBOARD & PROFILE ==========
function showUNZADashboard() {
  if (GeologyLib?.showUNZADashboard) GeologyLib.showUNZADashboard();
  else showLibraryError('showUNZADashboard');
}

function showGPADetails() {
  if (GeologyLib?.showGPADetails) GeologyLib.showGPADetails();
  else showLibraryError('showGPADetails');
}

function showProfileEditor() {
  if (GeologyLib?.showProfileEditor) GeologyLib.showProfileEditor();
  else showLibraryError('showProfileEditor');
}

function viewProfile() {
  if (GeologyLib?.viewProfile) GeologyLib.viewProfile();
  else showLibraryError('viewProfile');
}

function showProgramRequirements() {
  if (GeologyLib?.showProgramRequirements) GeologyLib.showProgramRequirements();
  else showLibraryError('showProgramRequirements');
}

function checkGraduationReadiness() {
  if (GeologyLib?.checkGraduationReadiness) GeologyLib.checkGraduationReadiness();
  else showLibraryError('checkGraduationReadiness');
}

// ========== COURSES ==========
function viewAllCourses() {
  if (GeologyLib?.viewAllCourses) GeologyLib.viewAllCourses();
  else showLibraryError('viewAllCourses');
}

function addCourse() {
  if (GeologyLib?.addCourse) GeologyLib.addCourse();
  else showLibraryError('addCourse');
}

function showAddCourseModal() {
  if (GeologyLib?.showAddCourseModal) GeologyLib.showAddCourseModal();
  else showLibraryError('showAddCourseModal');
}

function viewAssessments() {
  if (GeologyLib?.viewAssessments) GeologyLib.viewAssessments();
  else showLibraryError('viewAssessments');
}

function addAssessment() {
  if (GeologyLib?.addAssessment) GeologyLib.addAssessment();
  else showLibraryError('addAssessment');
}

function showAddAssessmentModal() {
  if (GeologyLib?.showAddAssessmentModal) GeologyLib.showAddAssessmentModal();
  else showLibraryError('showAddAssessmentModal');
}

function showCourseProgress() {
  if (GeologyLib?.showCourseProgress) GeologyLib.showCourseProgress();
  else showLibraryError('showCourseProgress');
}

// ========== GRADES ==========
function viewGrades() {
  if (GeologyLib?.viewGrades) GeologyLib.viewGrades();
  else showLibraryError('viewGrades');
}

function enterGrades() {
  if (GeologyLib?.enterGrades) GeologyLib.enterGrades();
  else showLibraryError('enterGrades');
}

// ========== CERTIFICATIONS ==========
function viewCertifications() {
  if (GeologyLib?.viewCertifications) GeologyLib.viewCertifications();
  else showLibraryError('viewCertifications');
}

function addCertification() {
  if (GeologyLib?.addCertification) GeologyLib.addCertification();
  else showLibraryError('addCertification');
}

function showAddCertificationModal() {
  if (GeologyLib?.showAddCertificationModal) GeologyLib.showAddCertificationModal();
  else showLibraryError('showAddCertificationModal');
}

function checkCertExpiry() {
  if (GeologyLib?.checkCertExpiry) GeologyLib.checkCertExpiry();
  else showLibraryError('checkCertExpiry');
}

// ========== INDUSTRIAL TRAINING ==========
function viewTraining() {
  if (GeologyLib?.viewTraining) GeologyLib.viewTraining();
  else showLibraryError('viewTraining');
}

function addTraining() {
  if (GeologyLib?.addTraining) GeologyLib.addTraining();
  else showLibraryError('addTraining');
}

function showAddTrainingModal() {
  if (GeologyLib?.showAddTrainingModal) GeologyLib.showAddTrainingModal();
  else showLibraryError('showAddTrainingModal');
}

function trackTrainingHours() {
  if (GeologyLib?.trackTrainingHours) GeologyLib.trackTrainingHours();
  else showLibraryError('trackTrainingHours');
}

// ========== FINANCES ==========
function viewExpenses() {
  if (GeologyLib?.viewExpenses) GeologyLib.viewExpenses();
  else showLibraryError('viewExpenses');
}

function addExpense() {
  if (GeologyLib?.addExpense) GeologyLib.addExpense();
  else showLibraryError('addExpense');
}

function showAddExpenseModal() {
  if (GeologyLib?.showAddExpenseModal) GeologyLib.showAddExpenseModal();
  else showLibraryError('showAddExpenseModal');
}

function spendingAnalysis() {
  if (GeologyLib?.spendingAnalysis) GeologyLib.spendingAnalysis();
  else showLibraryError('spendingAnalysis');
}

function viewFeeStructure() {
  if (GeologyLib?.viewFeeStructure) GeologyLib.viewFeeStructure();
  else showLibraryError('viewFeeStructure');
}

// ========== SCHEDULE ==========
function showTodaysSchedule() {
  if (GeologyLib?.showTodaysSchedule) GeologyLib.showTodaysSchedule();
  else showLibraryError('showTodaysSchedule');
}

function showWeeklySchedule() {
  if (GeologyLib?.showWeeklySchedule) GeologyLib.showWeeklySchedule();
  else showLibraryError('showWeeklySchedule');
}

function viewFullTimetable() {
  if (GeologyLib?.viewFullTimetable) GeologyLib.viewFullTimetable();
  else showLibraryError('viewFullTimetable');
}

function showUpcomingDeadlines() {
  if (GeologyLib?.showUpcomingDeadlines) GeologyLib.showUpcomingDeadlines();
  else showLibraryError('showUpcomingDeadlines');
}

function viewStudySessions() {
  if (GeologyLib?.viewStudySessions) GeologyLib.viewStudySessions();
  else showLibraryError('viewStudySessions');
}

function addStudySession() {
  if (GeologyLib?.addStudySession) GeologyLib.addStudySession();
  else showLibraryError('addStudySession');
}

function addDueDate() {
  if (GeologyLib?.addDueDate) GeologyLib.addDueDate();
  else showLibraryError('addDueDate');
}

// ========== DOCUMENTS ==========
function uploadScript() {
  if (GeologyLib?.uploadScript) GeologyLib.uploadScript();
  else showLibraryError('uploadScript');
}

function openFolders() {
  if (GeologyLib?.openFolders) GeologyLib.openFolders();
  else showLibraryError('openFolders');
}

function searchDocuments() {
  if (GeologyLib?.searchDocuments) GeologyLib.searchDocuments();
  else showLibraryError('searchDocuments');
}

// ========== REPORTS ==========
function createUNZAReport() {
  if (GeologyLib?.createUNZAReport) GeologyLib.createUNZAReport();
  else showLibraryError('createUNZAReport');
}

function emailProgressReport() {
  if (GeologyLib?.emailProgressReport) GeologyLib.emailProgressReport();
  else showLibraryError('emailProgressReport');
}

// ========== SYSTEM ==========
function initializeCompleteSystem() {
  if (GeologyLib?.initializeCompleteSystem) GeologyLib.initializeCompleteSystem();
  else showLibraryError('initializeCompleteSystem');
}

function softReset() {
  if (GeologyLib?.softReset) GeologyLib.softReset();
  else showLibraryError('softReset');
}

function nukeSystem() {
  if (GeologyLib?.nukeSystem) GeologyLib.nukeSystem();
  else showLibraryError('nukeSystem');
}

function showHiddenTables() {
  if (GeologyLib?.showHiddenTables) GeologyLib.showHiddenTables();
  else showLibraryError('showHiddenTables');
}

function hideDatabaseTables() {
  if (GeologyLib?.hideDatabaseTables) GeologyLib.hideDatabaseTables();
  else showLibraryError('hideDatabaseTables');
}

function showNormalizedTables() {
  if (GeologyLib?.showNormalizedTables) GeologyLib.showNormalizedTables();
  else showLibraryError('showNormalizedTables');
}

function upgradeStudentsTable() {
  if (GeologyLib?.upgradeStudentsTable) GeologyLib.upgradeStudentsTable();
  else showLibraryError('upgradeStudentsTable');
}

// ========== VERSION & HELP ==========
function showVersion() {
  if (GeologyLib?.showVersion) GeologyLib.showVersion();
  else showLibraryError('showVersion');
}

function viewChangelog() {
  if (GeologyLib?.viewChangelog) GeologyLib.viewChangelog();
  else showLibraryError('viewChangelog');
}

function showHelp() {
  if (GeologyLib?.showHelp) GeologyLib.showHelp();
  else showLibraryError('showHelp');
}

// ========== TESTING ==========
function testLibraryConnection() {
  if (GeologyLib?.testLibraryConnection) GeologyLib.testLibraryConnection();
  else showLibraryError('testLibraryConnection');
}

function runAllLibraryTests() {
  if (GeologyLib?.runAllLibraryTests) GeologyLib.runAllLibraryTests();
  else showLibraryError('runAllLibraryTests');
}

function runAllTemplateTests() {
  if (GeologyLib?.runAllTemplateTests) GeologyLib.runAllTemplateTests();
  else showLibraryError('runAllTemplateTests');
}

function showLibraryDiagnostic() {
  if (GeologyLib?.showLibraryDiagnostic) GeologyLib.showLibraryDiagnostic();
  else showLibraryError('showLibraryDiagnostic');
}

function fixLibraryConnection() {
  if (GeologyLib?.fixLibraryConnection) GeologyLib.fixLibraryConnection();
  else showLibraryError('fixLibraryConnection');
}

function forceLibraryReload() {
  if (GeologyLib?.forceLibraryReload) GeologyLib.forceLibraryReload();
  else showLibraryError('forceLibraryReload');
}

// Individual Test Functions
function testConfig() {
  if (GeologyLib?.testConfig) GeologyLib.testConfig();
  else showLibraryError('testConfig');
}

function testDatabase() {
  if (GeologyLib?.testDatabase) GeologyLib.testDatabase();
  else showLibraryError('testDatabase');
}

function testGPA() {
  if (GeologyLib?.testGPA) GeologyLib.testGPA();
  else showLibraryError('testGPA');
}

function testCourses() {
  if (GeologyLib?.testCourses) GeologyLib.testCourses();
  else showLibraryError('testCourses');
}

function testAssessments() {
  if (GeologyLib?.testAssessments) GeologyLib.testAssessments();
  else showLibraryError('testAssessments');
}

function testGrades() {
  if (GeologyLib?.testGrades) GeologyLib.testGrades();
  else showLibraryError('testGrades');
}

function testCertifications() {
  if (GeologyLib?.testCertifications) GeologyLib.testCertifications();
  else showLibraryError('testCertifications');
}

function testExpenses() {
  if (GeologyLib?.testExpenses) GeologyLib.testExpenses();
  else showLibraryError('testExpenses');
}

function testTraining() {
  if (GeologyLib?.testTraining) GeologyLib.testTraining();
  else showLibraryError('testTraining');
}

function testTimetable() {
  if (GeologyLib?.testTimetable) GeologyLib.testTimetable();
  else showLibraryError('testTimetable');
}

function testStudySessions() {
  if (GeologyLib?.testStudySessions) GeologyLib.testStudySessions();
  else showLibraryError('testStudySessions');
}

function testDueDates() {
  if (GeologyLib?.testDueDates) GeologyLib.testDueDates();
  else showLibraryError('testDueDates');
}

function testReports() {
  if (GeologyLib?.testReports) GeologyLib.testReports();
  else showLibraryError('testReports');
}

function testSystem() {
  if (GeologyLib?.testSystem) GeologyLib.testSystem();
  else showLibraryError('testSystem');
}

function testUI() {
  if (GeologyLib?.testUI) GeologyLib.testUI();
  else showLibraryError('testUI');
}

function testProfileSystem() {
  if (GeologyLib?.testProfileSystem) GeologyLib.testProfileSystem();
  else showLibraryError('testProfileSystem');
}

function testProgress() {
  if (GeologyLib?.testProgress) GeologyLib.testProgress();
  else showLibraryError('testProgress');
}

function testProfile() {
  if (GeologyLib?.testProfile) GeologyLib.testProfile();
  else showLibraryError('testProfile');
}

// Helper function for library errors with UI safety
function showLibraryError(functionName) {
  try {
    SpreadsheetApp.getUi().alert(
      '⚠️ Library Error',
      `Function "${functionName}" not available.\n\nPlease check your library connection.`,
      SpreadsheetApp.getUi().ButtonSet.OK
    );
  } catch (e) {
    console.log(`UI not available: ${functionName} not available`);
  }
}

console.log('✅ Thin template loaded');
