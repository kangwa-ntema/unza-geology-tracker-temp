import globals from 'globals';

export default [
  {
    files: ['**/*.js', '**/*.gs'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        // Google Apps Script globals
        SpreadsheetApp: 'readonly',
        DriveApp: 'readonly',
        DocumentApp: 'readonly',
        GmailApp: 'readonly',
        CalendarApp: 'readonly',
        UrlFetchApp: 'readonly',
        Utilities: 'readonly',
        Logger: 'readonly',
        console: 'readonly',
        PropertiesService: 'readonly',
        CacheService: 'readonly',
        LockService: 'readonly',
        ScriptApp: 'readonly',
        Session: 'readonly',
        HtmlService: 'readonly',
        ContentService: 'readonly',

        // Your app globals
        CONFIG: 'readonly',
        APP_VERSION: 'readonly',
        TEMPLATE_READY: 'readonly',
        GeologyLib: 'readonly',
        TemplateUtils: 'readonly',
        TemplateLocal: 'readonly',
        TemplateWrappers: 'readonly',
        TemplateTests: 'readonly',
        TemplateMenu: 'readonly',
        LibraryChecker: 'readonly',
        TemplateVersion: 'readonly',
        showVersion: 'readonly',
        checkVersionCompatibility: 'readonly',
        viewFeeStructure: 'readonly',
        showHelp: 'readonly',
        testLibraryConnection: 'readonly',
        runAllTemplateTests: 'readonly',
        testWrappers: 'readonly',
        testLocalFunctions: 'readonly',
        testProfileWrappers: 'readonly',
        forceLibraryReload: 'readonly',
        showLibraryDiagnostic: 'readonly',
        fixLibraryConnection: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'no-undef': 'error',
    },
  },
];
