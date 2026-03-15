// 05_LocalFunctions.gs

// ==============================================
// LOCAL FUNCTIONS - Run without library
// ==============================================

const TemplateLocal = {
  viewFeeStructure: function () {
    const html = HtmlService.createHtmlOutput(
      `
      <html>
        <head>
          <link rel="stylesheet" href="https://ssl.gstatic.com/docs/script/css/add-ons.css">
          <style>
            body { font-family: 'Google Sans', sans-serif; padding: 20px; }
            .fee-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            .fee-table th { text-align: left; padding: 12px; background: #f8f9fa; }
            .fee-table td { padding: 12px; border-bottom: 1px solid #dadce0; }
          </style>
        </head>
        <body>
          <h3 style="color:#1a73e8">UNZA SCHOOL OF MINES - FEE STRUCTURE</h3>
          <h4>A. Zambian Students</h4>
          <table class="fee-table">
            <tr><th>Programme</th><th>Tuition per Year</th></tr>
            <tr><td>Science-Based</td><td><strong>K31,878.00</strong></td></tr>
          </table>
          <h4>B. International Students</h4>
          <table class="fee-table">
            <tr><th>Programme</th><th>Tuition per Year</th></tr>
            <tr><td>Science-Based</td><td><strong>K62,890.00</strong></td></tr>
          </table>
          <h4>C. Other Fees</h4>
          <table class="fee-table">
            <tr><th>Fee Type</th><th>Amount</th><th>Period</th></tr>
            <tr><td>Registration</td><td>K40.00</td><td>Per Year</td></tr>
            <tr><td>Examination</td><td>K50.00</td><td>Per Course</td></tr>
            <tr><td>Medical</td><td>K200.00</td><td>Per Year</td></tr>
          </table>
          <div style="margin-top: 20px;">
            <button class="btn btn-primary" onclick="google.script.host.close()">Close</button>
          </div>
        </body>
      </html>
    `
    )
      .setWidth(500)
      .setHeight(500);
    SpreadsheetApp.getUi().showModalDialog(html, '💰 Fee Structure');
  },

  showHelp: function () {
    // SAFETY CHECK
    if (typeof TemplateUtils === 'undefined') {
      SpreadsheetApp.getUi().alert(
        '⚠️ Error',
        'Utilities not loaded. Please refresh the spreadsheet.',
        SpreadsheetApp.getUi().ButtonSet.OK
      );
      return;
    }

    const status = TemplateUtils.getLibraryStatus();
    const statusMessage = status.connected
      ? `<span style="color:#0f9d58">✅ ${status.message}</span>`
      : `<span style="color:#d93025">❌ Library not connected</span>`;

    const html = HtmlService.createHtmlOutput(
      `
      <html>
        <head>
          <link rel="stylesheet" href="https://ssl.gstatic.com/docs/script/css/add-ons.css">
          <style>
            body { font-family: 'Google Sans', sans-serif; padding: 20px; }
            .step { margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 8px; }
            .version-badge { 
              background: #1a73e8; 
              color: white; 
              padding: 4px 12px; 
              border-radius: 16px;
              display: inline-block;
              font-size: 14px;
            }
            .status { margin: 10px 0; padding: 10px; border-radius: 4px; }
          </style>
        </head>
        <body>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="color:#1a73e8; margin:0">📋 UNZA Geology Tracker</h3>
            <span class="version-badge">v${APP_VERSION}</span>
          </div>
          <div class="status">${statusMessage}</div>
          <div class="step">
            <h4>🚀 Getting Started</h4>
            <p>1. Go to <strong>System → Initialize System</strong> to set up your database</p>
            <p>2. Add your courses under <strong>Courses → Add Course</strong></p>
            <p>3. Add assessments under <strong>Courses → Add Assessment</strong></p>
            <p>4. Enter your grades under <strong>Grades → Enter Grades</strong></p>
          </div>
          <div class="step">
            <h4>📊 Tracking Progress</h4>
            <p>• View your GPA anytime from the Dashboard</p>
            <p>• Check graduation requirements under Graduation Status</p>
            <p>• Track expenses, certifications, and industrial training</p>
          </div>
          <div class="step">
            <h4>📅 Schedule Management</h4>
            <p>• View your timetable under <strong>Schedule</strong> menu</p>
            <p>• Add study sessions to track personal study time</p>
            <p>• Set due dates for assignments and exams</p>
          </div>
          <div class="step">
            <h4>🔧 Troubleshooting</h4>
            <p>• <strong>Library not connected?</strong> Check your LIBRARY_ID in Config.gs</p>
            <p>• <strong>Functions not working?</strong> Run Tests → Test Library Connection</p>
            <p>• <strong>Need to reset?</strong> Use System → Soft Reset or Nuke System</p>
          </div>
          <div class="step">
            <h4>🛠️ Need Help?</h4>
            <p>• Current Version: <strong>${APP_VERSION}</strong></p>
            <p>• Library ID: <strong>${LIBRARY_ID.substring(0, 20)}...</strong></p>
            <p>• Check Changelog for recent updates</p>
            <p>• Contact: support@unza.edu.zm</p>
          </div>
          <div style="margin-top: 20px; text-align: center;">
            <button class="btn btn-primary" onclick="google.script.host.close()">Close</button>
          </div>
        </body>
      </html>
    `
    )
      .setWidth(500)
      .setHeight(700);
    SpreadsheetApp.getUi().showModalDialog(html, '📋 User Guide');
  },

  showVersion: function () {
    // SAFETY CHECK
    if (typeof TemplateUtils === 'undefined') {
      SpreadsheetApp.getUi().alert(
        `📍 UNZA Geology Tracker v${APP_VERSION}\n\nTemplate Version\nLibrary ID: ${LIBRARY_ID}\n\n⚠️ Utilities not loaded`,
        SpreadsheetApp.getUi().ButtonSet.OK
      );
      return;
    }

    const ui = SpreadsheetApp.getUi();
    let message = `📍 UNZA Geology Tracker v${APP_VERSION}\n\n`;
    message += `Template Version\n`;
    message += `Library ID: ${LIBRARY_ID}\n\n`;

    const status = TemplateUtils.getLibraryStatus();
    if (status.connected) {
      message += `✅ ${status.message}`;
    } else {
      message += `❌ Library not connected\n`;
      message += `Reason: ${status.reason || 'Unknown error'}`;
    }
    ui.alert(message);
  },
};

// Global functions
function viewFeeStructure() {
  TemplateLocal.viewFeeStructure();
}
function showHelp() {
  TemplateLocal.showHelp();
}
function showVersion() {
  TemplateLocal.showVersion();
}

if (typeof TEMPLATE_READY !== 'undefined') {
  TEMPLATE_READY.local = true;
}
