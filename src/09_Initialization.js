// 09_Initialization.gs

// ==============================================
// TEMPLATE INITIALIZATION
// ==============================================

function initializeTemplate() {
  const ui = SpreadsheetApp.getUi();

  // Check library connection
  const status = TemplateUtils.getLibraryStatus();

  let message = '🔧 TEMPLATE SETUP\n\n';

  if (status.connected) {
    message += `✅ Library: Connected\n`;
    message += `📚 Version: ${status.version}\n`;
  } else {
    message += `❌ Library: Not connected\n`;
    message += `⚠️ Please check your LIBRARY_ID\n`;
  }

  message += `\n📋 Template Version: v${APP_VERSION}\n`;
  message += `🔑 Library ID: ${LIBRARY_ID}\n\n`;

  message += `What would you like to do?\n\n`;
  message += `• Run 'System → Initialize System' to create database\n`;
  message += `• Run 'Testing → Test Library Connection' to debug\n`;
  message += `• Check 'Help' for instructions\n`;

  ui.alert('Template Setup', message, ui.ButtonSet.OK);
}

// Run this on first open if you want
function onFirstOpen() {
  initializeTemplate();
}
