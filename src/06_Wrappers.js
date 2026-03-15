// 06_Wrappers.gs

// ==============================================
// WRAPPER FUNCTIONS - Call library via safe handler
// ==============================================

const TemplateWrappers = {
  _call: function (functionName, ...args) {
    return TemplateUtils.safeCall(functionName, ...args);
  },

  // Dashboard & GPA
  showUNZADashboard: function () {
    this._call('showUNZADashboard');
  },
  showGPADetails: function () {
    this._call('showGPADetails');
  },
  showProgramRequirements: function () {
    this._call('showProgramRequirements');
  },
  checkGraduationReadiness: function () {
    this._call('checkGraduationReadiness');
  },

  // Profile
  showProfileEditor: function () {
    this._call('showProfileEditor');
  },
  viewProfile: function () {
    this._call('viewProfile');
  },
  getProfileSummary: function () {
    return this._call('getProfileSummary');
  },
  testProfileSystem: function () {
    this._call('testProfileSystem');
  },

  // Courses
  viewAllCourses: function () {
    this._call('viewAllCourses');
  },
  addCourse: function () {
    this._call('showAddCourseModal');
  },
  viewAssessments: function () {
    this._call('viewAssessments');
  },
  addAssessment: function () {
    this._call('showAddAssessmentModal');
  },
  showCourseProgress: function () {
    this._call('showCourseProgress');
  },

  // Grades
  viewGrades: function () {
    this._call('viewGrades');
  },
  enterGrades: function () {
    this._call('enterGrades');
  },

  // Certifications
  viewCertifications: function () {
    this._call('viewCertifications');
  },
  addCertification: function () {
    this._call('showAddCertificationModal');
  },
  checkCertExpiry: function () {
    this._call('checkCertExpiry');
  },

  // Training
  viewTraining: function () {
    this._call('viewTraining');
  },
  addTraining: function () {
    this._call('showAddTrainingModal');
  },
  trackTrainingHours: function () {
    this._call('trackTrainingHours');
  },

  // Expenses
  viewExpenses: function () {
    this._call('viewExpenses');
  },
  addExpense: function () {
    this._call('showAddExpenseModal');
  },
  spendingAnalysis: function () {
    this._call('spendingAnalysis');
  },

  // Schedule
  showTodaysSchedule: function () {
    this._call('showTodaysSchedule');
  },
  showWeeklySchedule: function () {
    this._call('showWeeklySchedule');
  },
  viewFullTimetable: function () {
    this._call('viewFullTimetable');
  },
  showUpcomingDeadlines: function () {
    this._call('showUpcomingDeadlines');
  },
  viewStudySessions: function () {
    this._call('viewStudySessions');
  },
  addStudySession: function () {
    this._call('addStudySession');
  },
  addDueDate: function () {
    this._call('addDueDate');
  },

  // Documents
  uploadScript: function () {
    this._call('uploadScript');
  },
  openFolders: function () {
    this._call('openFolders');
  },
  searchDocuments: function () {
    this._call('searchDocuments');
  },

  // Reports
  createUNZAReport: function () {
    this._call('createUNZAReport');
  },
  emailProgressReport: function () {
    this._call('emailProgressReport');
  },

  // System
  initializeCompleteSystem: function () {
    this._call('initializeCompleteSystem');
  },
  softReset: function () {
    this._call('softReset');
  },
  nukeSystem: function () {
    this._call('nukeSystem');
  },
  showHiddenTables: function () {
    this._call('showHiddenTables');
  },
  hideDatabaseTables: function () {
    this._call('hideDatabaseTables');
  },
  showNormalizedTables: function () {
    this._call('showNormalizedTables');
  },

  // Changelog
  viewChangelog: function () {
    this._call('viewChangelog');
  },
};

// Global functions
function showUNZADashboard() {
  TemplateWrappers.showUNZADashboard();
}
function showGPADetails() {
  TemplateWrappers.showGPADetails();
}
function showProfileEditor() {
  TemplateWrappers.showProfileEditor();
}
function viewProfile() {
  TemplateWrappers.viewProfile();
}
function testProfileSystem() {
  TemplateWrappers.testProfileSystem();
}
function showProgramRequirements() {
  TemplateWrappers.showProgramRequirements();
}
function checkGraduationReadiness() {
  TemplateWrappers.checkGraduationReadiness();
}
function viewAllCourses() {
  TemplateWrappers.viewAllCourses();
}
function addCourse() {
  TemplateWrappers.addCourse();
}
function viewAssessments() {
  TemplateWrappers.viewAssessments();
}
function addAssessment() {
  TemplateWrappers.addAssessment();
}
function showCourseProgress() {
  TemplateWrappers.showCourseProgress();
}
function viewGrades() {
  TemplateWrappers.viewGrades();
}
function enterGrades() {
  TemplateWrappers.enterGrades();
}
function viewCertifications() {
  TemplateWrappers.viewCertifications();
}
function addCertification() {
  TemplateWrappers.addCertification();
}
function checkCertExpiry() {
  TemplateWrappers.checkCertExpiry();
}
function viewTraining() {
  TemplateWrappers.viewTraining();
}
function addTraining() {
  TemplateWrappers.addTraining();
}
function trackTrainingHours() {
  TemplateWrappers.trackTrainingHours();
}
function viewExpenses() {
  TemplateWrappers.viewExpenses();
}
function addExpense() {
  TemplateWrappers.addExpense();
}
function spendingAnalysis() {
  TemplateWrappers.spendingAnalysis();
}
function showTodaysSchedule() {
  TemplateWrappers.showTodaysSchedule();
}
function showWeeklySchedule() {
  TemplateWrappers.showWeeklySchedule();
}
function viewFullTimetable() {
  TemplateWrappers.viewFullTimetable();
}
function showUpcomingDeadlines() {
  TemplateWrappers.showUpcomingDeadlines();
}
function viewStudySessions() {
  TemplateWrappers.viewStudySessions();
}
function addStudySession() {
  TemplateWrappers.addStudySession();
}
function addDueDate() {
  TemplateWrappers.addDueDate();
}
function uploadScript() {
  TemplateWrappers.uploadScript();
}
function openFolders() {
  TemplateWrappers.openFolders();
}
function searchDocuments() {
  TemplateWrappers.searchDocuments();
}
function createUNZAReport() {
  TemplateWrappers.createUNZAReport();
}
function emailProgressReport() {
  TemplateWrappers.emailProgressReport();
}
function initializeCompleteSystem() {
  TemplateWrappers.initializeCompleteSystem();
}
function softReset() {
  TemplateWrappers.softReset();
}
function nukeSystem() {
  TemplateWrappers.nukeSystem();
}
function showHiddenTables() {
  TemplateWrappers.showHiddenTables();
}
function hideDatabaseTables() {
  TemplateWrappers.hideDatabaseTables();
}
function showNormalizedTables() {
  TemplateWrappers.showNormalizedTables();
}
function viewChangelog() {
  TemplateWrappers.viewChangelog();
}

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.wrappers = true;
}
