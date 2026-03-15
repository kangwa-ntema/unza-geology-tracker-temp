// 01_Config.gs

// ==============================================
// ULTRA-THIN TEMPLATE - ONE FILE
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

  // Create menu using library's menu function
  if (typeof GeologyLib.createFullMenu === 'function') {
    GeologyLib.createFullMenu();
    console.log('✅ Menu created from library');
  } else {
    // Fallback simple menu if library function not available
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

// ==============================================
// PASSTHROUGH FUNCTIONS - All just call library
// ==============================================

// Dashboard & GPA
function showUNZADashboard() {
  GeologyLib?.showUNZADashboard?.();
}
function showGPADetails() {
  GeologyLib?.showGPADetails?.();
}
function showProgramRequirements() {
  GeologyLib?.showProgramRequirements?.();
}
function checkGraduationReadiness() {
  GeologyLib?.checkGraduationReadiness?.();
}

// Profile
function showProfileEditor() {
  GeologyLib?.showProfileEditor?.();
}
function viewProfile() {
  GeologyLib?.viewProfile?.();
}

// Courses
function viewAllCourses() {
  GeologyLib?.viewAllCourses?.();
}
function addCourse() {
  GeologyLib?.addCourse?.();
}
function viewAssessments() {
  GeologyLib?.viewAssessments?.();
}
function addAssessment() {
  GeologyLib?.addAssessment?.();
}
function showCourseProgress() {
  GeologyLib?.showCourseProgress?.();
}

// Grades
function viewGrades() {
  GeologyLib?.viewGrades?.();
}
function enterGrades() {
  GeologyLib?.enterGrades?.();
}

// Certifications
function viewCertifications() {
  GeologyLib?.viewCertifications?.();
}
function addCertification() {
  GeologyLib?.addCertification?.();
}
function checkCertExpiry() {
  GeologyLib?.checkCertExpiry?.();
}

// Training
function viewTraining() {
  GeologyLib?.viewTraining?.();
}
function addTraining() {
  GeologyLib?.addTraining?.();
}
function trackTrainingHours() {
  GeologyLib?.trackTrainingHours?.();
}

// Expenses
function viewExpenses() {
  GeologyLib?.viewExpenses?.();
}
function addExpense() {
  GeologyLib?.addExpense?.();
}
function spendingAnalysis() {
  GeologyLib?.spendingAnalysis?.();
}
function viewFeeStructure() {
  GeologyLib?.viewFeeStructure?.();
}

// Schedule
function showTodaysSchedule() {
  GeologyLib?.showTodaysSchedule?.();
}
function showWeeklySchedule() {
  GeologyLib?.showWeeklySchedule?.();
}
function viewFullTimetable() {
  GeologyLib?.viewFullTimetable?.();
}
function showUpcomingDeadlines() {
  GeologyLib?.showUpcomingDeadlines?.();
}
function viewStudySessions() {
  GeologyLib?.viewStudySessions?.();
}
function addStudySession() {
  GeologyLib?.addStudySession?.();
}
function addDueDate() {
  GeologyLib?.addDueDate?.();
}

// Documents
function uploadScript() {
  GeologyLib?.uploadScript?.();
}
function openFolders() {
  GeologyLib?.openFolders?.();
}
function searchDocuments() {
  GeologyLib?.searchDocuments?.();
}

// Reports
function createUNZAReport() {
  GeologyLib?.createUNZAReport?.();
}
function emailProgressReport() {
  GeologyLib?.emailProgressReport?.();
}

// System
function initializeCompleteSystem() {
  GeologyLib?.initializeCompleteSystem?.();
}
function softReset() {
  GeologyLib?.softReset?.();
}
function nukeSystem() {
  GeologyLib?.nukeSystem?.();
}
function showHiddenTables() {
  GeologyLib?.showHiddenTables?.();
}
function hideDatabaseTables() {
  GeologyLib?.hideDatabaseTables?.();
}
function showNormalizedTables() {
  GeologyLib?.showNormalizedTables?.();
}

// Version & Help
function showVersion() {
  GeologyLib?.showVersion?.();
}
function viewChangelog() {
  GeologyLib?.viewChangelog?.();
}
function showHelp() {
  GeologyLib?.showHelp?.();
}

// Testing
function testLibraryConnection() {
  GeologyLib?.testLibraryConnection?.();
}
function runAllTemplateTests() {
  GeologyLib?.runAllTemplateTests?.();
}
function showLibraryDiagnostic() {
  GeologyLib?.showLibraryDiagnostic?.();
}
function fixLibraryConnection() {
  GeologyLib?.fixLibraryConnection?.();
}
function forceLibraryReload() {
  GeologyLib?.forceLibraryReload?.();
}

console.log('✅ Thin template loaded, waiting for library...');
