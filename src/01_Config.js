// 01_Config.gs (or whatever your thin template file is called)

// ==============================================
// ULTRA-THIN TEMPLATE - ONE FILE
// UNZA Geology Tracker - School of Mines
// ==============================================

// This MUST match the identifier you set in the Libraries dialog
const LIBRARY_ID = '1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2';

// Load the library - this is the CORRECT way
let GeologyLib;
try {
  // In Apps Script, libraries are loaded by identifier, not by assigning the ID
  GeologyLib = GeologyLib; // This will be populated by the library if properly linked

  // Check if library loaded correctly
  if (GeologyLib && typeof GeologyLib === 'object' && Object.keys(GeologyLib).length > 0) {
    console.log('✅ Library loaded with', Object.keys(GeologyLib).length, 'functions');
  } else {
    console.warn('⚠️ Library loaded but may be empty');
  }
} catch (e) {
  console.error('❌ Library failed to load:', e);
  GeologyLib = null;
}

// ==============================================
// SINGLE onOpen FUNCTION
// ==============================================
function onOpen() {
  Utilities.sleep(500);
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  if (!GeologyLib || typeof GeologyLib !== 'object') {
    ui.alert(
      '⚠️ Library Error',
      'Could not load Geology Tracker library.\n\n' +
        'Please check:\n' +
        '1. Go to Extensions → Apps Script\n' +
        '2. Click "Libraries" in left sidebar\n' +
        '3. Add Library ID: ' +
        LIBRARY_ID +
        '\n' +
        '4. Set Identifier to: GeologyLib\n' +
        '5. Select the latest version\n' +
        '6. Click Add and refresh',
      ui.ButtonSet.OK
    );

    // Show minimal fallback menu
    ui.createMenu('⛏️ UNZA Geology Tracker')
      .addItem('🔧 Fix Library', 'showLibrarySetup')
      .addToUi();
    return;
  }

  // Create menu using library's menu function
  if (typeof GeologyLib.createFullMenu === 'function') {
    GeologyLib.createFullMenu();
    console.log('✅ Full menu created from library');
  } else {
    // Fallback if library function not available
    ui.createMenu('⛏️ UNZA Geology Tracker')
      .addItem('📊 Dashboard', 'showUNZADashboard')
      .addItem('📈 GPA', 'showGPADetails')
      .addItem('👤 Profile', 'showProfileEditor')
      .addToUi();
    console.warn('⚠️ Using fallback menu');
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
  ui.alert(
    '🔧 Library Setup Instructions',
    '1. Go to Extensions → Apps Script\n' +
      '2. Click "Libraries" in the left sidebar\n' +
      '3. Add this Library ID:\n' +
      '   ' +
      LIBRARY_ID +
      '\n' +
      '4. Set Identifier to: GeologyLib\n' +
      '5. Select the latest version\n' +
      '6. Click Add\n' +
      '7. Refresh this spreadsheet',
    ui.ButtonSet.OK
  );
}

// ==============================================
// PASSTHROUGH FUNCTIONS - All just call library
// ==============================================

// Dashboard & GPA
function showUNZADashboard() {
  if (!GeologyLib?.showUNZADashboard) {
    showLibraryError('showUNZADashboard');
    return;
  }
  GeologyLib.showUNZADashboard();
}

function showGPADetails() {
  if (!GeologyLib?.showGPADetails) {
    showLibraryError('showGPADetails');
    return;
  }
  GeologyLib.showGPADetails();
}

function showProgramRequirements() {
  if (!GeologyLib?.showProgramRequirements) {
    showLibraryError('showProgramRequirements');
    return;
  }
  GeologyLib.showProgramRequirements();
}

function checkGraduationReadiness() {
  if (!GeologyLib?.checkGraduationReadiness) {
    showLibraryError('checkGraduationReadiness');
    return;
  }
  GeologyLib.checkGraduationReadiness();
}

// Profile
function showProfileEditor() {
  if (!GeologyLib?.showProfileEditor) {
    showLibraryError('showProfileEditor');
    return;
  }
  GeologyLib.showProfileEditor();
}

function viewProfile() {
  if (!GeologyLib?.viewProfile) {
    showLibraryError('viewProfile');
    return;
  }
  GeologyLib.viewProfile();
}

// Courses
function viewAllCourses() {
  if (!GeologyLib?.viewAllCourses) {
    showLibraryError('viewAllCourses');
    return;
  }
  GeologyLib.viewAllCourses();
}

function addCourse() {
  if (!GeologyLib?.addCourse) {
    showLibraryError('addCourse');
    return;
  }
  GeologyLib.addCourse();
}

function viewAssessments() {
  if (!GeologyLib?.viewAssessments) {
    showLibraryError('viewAssessments');
    return;
  }
  GeologyLib.viewAssessments();
}

function addAssessment() {
  if (!GeologyLib?.addAssessment) {
    showLibraryError('addAssessment');
    return;
  }
  GeologyLib.addAssessment();
}

function showCourseProgress() {
  if (!GeologyLib?.showCourseProgress) {
    showLibraryError('showCourseProgress');
    return;
  }
  GeologyLib.showCourseProgress();
}

// Grades
function viewGrades() {
  if (!GeologyLib?.viewGrades) {
    showLibraryError('viewGrades');
    return;
  }
  GeologyLib.viewGrades();
}

function enterGrades() {
  if (!GeologyLib?.enterGrades) {
    showLibraryError('enterGrades');
    return;
  }
  GeologyLib.enterGrades();
}

// Certifications
function viewCertifications() {
  if (!GeologyLib?.viewCertifications) {
    showLibraryError('viewCertifications');
    return;
  }
  GeologyLib.viewCertifications();
}

function addCertification() {
  if (!GeologyLib?.addCertification) {
    showLibraryError('addCertification');
    return;
  }
  GeologyLib.addCertification();
}

function checkCertExpiry() {
  if (!GeologyLib?.checkCertExpiry) {
    showLibraryError('checkCertExpiry');
    return;
  }
  GeologyLib.checkCertExpiry();
}

// Training
function viewTraining() {
  if (!GeologyLib?.viewTraining) {
    showLibraryError('viewTraining');
    return;
  }
  GeologyLib.viewTraining();
}

function addTraining() {
  if (!GeologyLib?.addTraining) {
    showLibraryError('addTraining');
    return;
  }
  GeologyLib.addTraining();
}

function trackTrainingHours() {
  if (!GeologyLib?.trackTrainingHours) {
    showLibraryError('trackTrainingHours');
    return;
  }
  GeologyLib.trackTrainingHours();
}

// Expenses
function viewExpenses() {
  if (!GeologyLib?.viewExpenses) {
    showLibraryError('viewExpenses');
    return;
  }
  GeologyLib.viewExpenses();
}

function addExpense() {
  if (!GeologyLib?.addExpense) {
    showLibraryError('addExpense');
    return;
  }
  GeologyLib.addExpense();
}

function spendingAnalysis() {
  if (!GeologyLib?.spendingAnalysis) {
    showLibraryError('spendingAnalysis');
    return;
  }
  GeologyLib.spendingAnalysis();
}

function viewFeeStructure() {
  if (!GeologyLib?.viewFeeStructure) {
    showLibraryError('viewFeeStructure');
    return;
  }
  GeologyLib.viewFeeStructure();
}

// Schedule
function showTodaysSchedule() {
  if (!GeologyLib?.showTodaysSchedule) {
    showLibraryError('showTodaysSchedule');
    return;
  }
  GeologyLib.showTodaysSchedule();
}

function showWeeklySchedule() {
  if (!GeologyLib?.showWeeklySchedule) {
    showLibraryError('showWeeklySchedule');
    return;
  }
  GeologyLib.showWeeklySchedule();
}

function viewFullTimetable() {
  if (!GeologyLib?.viewFullTimetable) {
    showLibraryError('viewFullTimetable');
    return;
  }
  GeologyLib.viewFullTimetable();
}

function showUpcomingDeadlines() {
  if (!GeologyLib?.showUpcomingDeadlines) {
    showLibraryError('showUpcomingDeadlines');
    return;
  }
  GeologyLib.showUpcomingDeadlines();
}

function viewStudySessions() {
  if (!GeologyLib?.viewStudySessions) {
    showLibraryError('viewStudySessions');
    return;
  }
  GeologyLib.viewStudySessions();
}

function addStudySession() {
  if (!GeologyLib?.addStudySession) {
    showLibraryError('addStudySession');
    return;
  }
  GeologyLib.addStudySession();
}

function addDueDate() {
  if (!GeologyLib?.addDueDate) {
    showLibraryError('addDueDate');
    return;
  }
  GeologyLib.addDueDate();
}

// Documents
function uploadScript() {
  if (!GeologyLib?.uploadScript) {
    showLibraryError('uploadScript');
    return;
  }
  GeologyLib.uploadScript();
}

function openFolders() {
  if (!GeologyLib?.openFolders) {
    showLibraryError('openFolders');
    return;
  }
  GeologyLib.openFolders();
}

function searchDocuments() {
  if (!GeologyLib?.searchDocuments) {
    showLibraryError('searchDocuments');
    return;
  }
  GeologyLib.searchDocuments();
}

// Reports
function createUNZAReport() {
  if (!GeologyLib?.createUNZAReport) {
    showLibraryError('createUNZAReport');
    return;
  }
  GeologyLib.createUNZAReport();
}

function emailProgressReport() {
  if (!GeologyLib?.emailProgressReport) {
    showLibraryError('emailProgressReport');
    return;
  }
  GeologyLib.emailProgressReport();
}

// System
function initializeCompleteSystem() {
  if (!GeologyLib?.initializeCompleteSystem) {
    showLibraryError('initializeCompleteSystem');
    return;
  }
  GeologyLib.initializeCompleteSystem();
}

function softReset() {
  if (!GeologyLib?.softReset) {
    showLibraryError('softReset');
    return;
  }
  GeologyLib.softReset();
}

function nukeSystem() {
  if (!GeologyLib?.nukeSystem) {
    showLibraryError('nukeSystem');
    return;
  }
  GeologyLib.nukeSystem();
}

function showHiddenTables() {
  if (!GeologyLib?.showHiddenTables) {
    showLibraryError('showHiddenTables');
    return;
  }
  GeologyLib.showHiddenTables();
}

function hideDatabaseTables() {
  if (!GeologyLib?.hideDatabaseTables) {
    showLibraryError('hideDatabaseTables');
    return;
  }
  GeologyLib.hideDatabaseTables();
}

function showNormalizedTables() {
  if (!GeologyLib?.showNormalizedTables) {
    showLibraryError('showNormalizedTables');
    return;
  }
  GeologyLib.showNormalizedTables();
}

// Version & Help
function showVersion() {
  if (!GeologyLib?.showVersion) {
    showLibraryError('showVersion');
    return;
  }
  GeologyLib.showVersion();
}

function viewChangelog() {
  if (!GeologyLib?.viewChangelog) {
    showLibraryError('viewChangelog');
    return;
  }
  GeologyLib.viewChangelog();
}

function showHelp() {
  if (!GeologyLib?.showHelp) {
    showLibraryError('showHelp');
    return;
  }
  GeologyLib.showHelp();
}

// Testing
function testLibraryConnection() {
  if (!GeologyLib?.testLibraryConnection) {
    showLibraryError('testLibraryConnection');
    return;
  }
  GeologyLib.testLibraryConnection();
}

function runAllTemplateTests() {
  if (!GeologyLib?.runAllTemplateTests) {
    showLibraryError('runAllTemplateTests');
    return;
  }
  GeologyLib.runAllTemplateTests();
}

function showLibraryDiagnostic() {
  if (!GeologyLib?.showLibraryDiagnostic) {
    showLibraryError('showLibraryDiagnostic');
    return;
  }
  GeologyLib.showLibraryDiagnostic();
}

function fixLibraryConnection() {
  if (!GeologyLib?.fixLibraryConnection) {
    showLibraryError('fixLibraryConnection');
    return;
  }
  GeologyLib.fixLibraryConnection();
}

function forceLibraryReload() {
  if (!GeologyLib?.forceLibraryReload) {
    showLibraryError('forceLibraryReload');
    return;
  }
  GeologyLib.forceLibraryReload();
}

// Error helper
function showLibraryError(functionName) {
  SpreadsheetApp.getUi().alert(
    '⚠️ Library Error',
    `Function "${functionName}" not available.\n\nPlease check your library connection.`,
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

console.log('✅ Thin template loaded, waiting for library...');
