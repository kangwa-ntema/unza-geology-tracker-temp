function debugLibraryConnection() {
  console.log('🔍 DEBUG: Manual library check');

  // Check if GeologyLib exists
  console.log('GeologyLib exists:', typeof GeologyLib !== 'undefined');

  if (typeof GeologyLib !== 'undefined') {
    console.log('GeologyLib type:', typeof GeologyLib);
    console.log('GeologyLib keys:', Object.keys(GeologyLib));

    // Try to access a known function
    if (typeof GeologyLib.getVersionInfo === 'function') {
      try {
        const version = GeologyLib.getVersionInfo();
        console.log('✅ getVersionInfo works:', version);
      } catch (e) {
        console.error('❌ getVersionInfo failed:', e);
      }
    } else {
      console.log('❌ getVersionInfo not available');
    }
  }

  // Check if library was added manually
  console.log('Checking for manual library addition...');

  const ui = SpreadsheetApp.getUi();
  ui.alert('Debug Info', 'Check the logs (View → Logs) for debug information', ui.ButtonSet.OK);
}
