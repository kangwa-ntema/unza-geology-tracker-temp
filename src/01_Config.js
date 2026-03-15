// 01_Config.gs

// ==============================================
// ULTRA-THIN TEMPLATE - ONE FILE TO RULE THEM ALL
// UNZA Geology Tracker - School of Mines
// ==============================================

const LIBRARY_ID = '1cCt4YE5RJn0Ow4vDExwJ5VcASWW-UfgiIFBQt5eFk0dxnU4yP3LKBpx2';
let GeologyLib;

try {
  GeologyLib = LIBRARY_ID;
  console.log('✅ Library loaded');
} catch (e) {
  console.error('❌ Library failed to load:', e);
}

// ==============================================
// SINGLE onOpen FUNCTION
// ==============================================
function onOpen() {
  Utilities.sleep(500);
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  if (!GeologyLib) {
    ui.alert(
      '⚠️ Library Error',
      'Could not load Geology Tracker library. Please contact support.',
      ui.ButtonSet.OK
    );
    return;
  }

  // Check library status
  if (typeof GeologyLib.checkLibraryStatus === 'function') {
    const status = GeologyLib.checkLibraryStatus();
    console.log('📚 Library status:', status);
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

  // Create menu using library's menu function
  if (typeof GeologyLib.createFullMenu === 'function') {
    GeologyLib.createFullMenu();
  } else {
    // Fallback menu if library function not available
    ui.createMenu('⛏️ UNZA Geology Tracker')
      .addItem('📊 My Dashboard', 'showUNZADashboard')
      .addItem('📈 My GPA', 'showGPADetails')
      .addItem('👤 My Profile', 'showProfileEditor')
      .addToUi();
  }
}

// ==============================================
// ALL MENU FUNCTIONS - Just pass through to library
// ==============================================
function showUNZADashboard() {
  GeologyLib?.showUNZADashboard();
}
function showGPADetails() {
  GeologyLib?.showGPADetails();
}
function showProfileEditor() {
  GeologyLib?.showProfileEditor();
}
function viewProfile() {
  GeologyLib?.viewProfile();
}
function showProgramRequirements() {
  GeologyLib?.showProgramRequirements();
}
function checkGraduationReadiness() {
  GeologyLib?.checkGraduationReadiness();
}
function viewAllCourses() {
  GeologyLib?.viewAllCourses();
}
function addCourse() {
  GeologyLib?.addCourse();
}
function viewAssessments() {
  GeologyLib?.viewAssessments();
}
function addAssessment() {
  GeologyLib?.addAssessment();
}
function showCourseProgress() {
  GeologyLib?.showCourseProgress();
}
function viewGrades() {
  GeologyLib?.viewGrades();
}
function enterGrades() {
  GeologyLib?.enterGrades();
}
function viewCertifications() {
  GeologyLib?.viewCertifications();
}
function addCertification() {
  GeologyLib?.addCertification();
}
function checkCertExpiry() {
  GeologyLib?.checkCertExpiry();
}
function viewTraining() {
  GeologyLib?.viewTraining();
}
function addTraining() {
  GeologyLib?.addTraining();
}
function trackTrainingHours() {
  GeologyLib?.trackTrainingHours();
}
function viewExpenses() {
  GeologyLib?.viewExpenses();
}
function addExpense() {
  GeologyLib?.addExpense();
}
function spendingAnalysis() {
  GeologyLib?.spendingAnalysis();
}
function viewFeeStructure() {
  GeologyLib?.viewFeeStructure();
}
function showTodaysSchedule() {
  GeologyLib?.showTodaysSchedule();
}
function showWeeklySchedule() {
  GeologyLib?.showWeeklySchedule();
}
function viewFullTimetable() {
  GeologyLib?.viewFullTimetable();
}
function showUpcomingDeadlines() {
  GeologyLib?.showUpcomingDeadlines();
}
function viewStudySessions() {
  GeologyLib?.viewStudySessions();
}
function addStudySession() {
  GeologyLib?.addStudySession();
}
function addDueDate() {
  GeologyLib?.addDueDate();
}
function uploadScript() {
  GeologyLib?.uploadScript();
}
function openFolders() {
  GeologyLib?.openFolders();
}
function searchDocuments() {
  GeologyLib?.searchDocuments();
}
function createUNZAReport() {
  GeologyLib?.createUNZAReport();
}
function emailProgressReport() {
  GeologyLib?.emailProgressReport();
}
function initializeCompleteSystem() {
  GeologyLib?.initializeCompleteSystem();
}
function softReset() {
  GeologyLib?.softReset();
}
function nukeSystem() {
  GeologyLib?.nukeSystem();
}
function showHiddenTables() {
  GeologyLib?.showHiddenTables();
}
function hideDatabaseTables() {
  GeologyLib?.hideDatabaseTables();
}
function showNormalizedTables() {
  GeologyLib?.showNormalizedTables();
}
function showVersion() {
  GeologyLib?.showVersion();
}
function viewChangelog() {
  GeologyLib?.viewChangelog();
}
function showHelp() {
  GeologyLib?.showHelp();
}

// Test functions
function testLibraryConnection() {
  GeologyLib?.testLibraryConnection();
}
function runAllTemplateTests() {
  GeologyLib?.runAllTemplateTests();
}
function showLibraryDiagnostic() {
  GeologyLib?.showLibraryDiagnostic();
}
function fixLibraryConnection() {
  GeologyLib?.fixLibraryConnection();
}
function forceLibraryReload() {
  GeologyLib?.forceLibraryReload();
}

console.log('✅ Thin template loaded');
