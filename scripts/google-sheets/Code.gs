/**
 * thedevscale: contact form -> Google Sheet
 *
 * Paste this into Extensions > Apps Script of the enquiries sheet, signed in as
 * thedevscales@gmail.com, then deploy it as a web app (see README.md in this folder).
 *
 * Script property required (Project Settings > Script properties):
 *   SHARED_SECRET  same value as GOOGLE_SHEETS_WEBHOOK_SECRET in Vercel
 */

var SHEET_ID = '1BwBzi33pHGdz9fXom9rHpzJm93XipZ6_GOftBy7lpYE';
var TAB_NAME = 'Enquiries';
var HEADERS = [
  'Submitted at',
  'Name',
  'Email',
  'Company',
  'Country',
  'Call time zone',
  'Service',
  'Budget range',
  'Message',
  'Page',
  'Status',
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var expected = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');

    if (!expected || body.secret !== expected) {
      return json_({ ok: false, error: 'unauthorized' });
    }

    lock.waitLock(10000);

    var sheet = getSheet_();
    sheet.appendRow([
      body.submittedAt ? new Date(body.submittedAt) : new Date(),
      clean_(body.name),
      clean_(body.email),
      clean_(body.company),
      clean_(body.country),
      clean_(body.timezone),
      clean_(body.service),
      clean_(body.budgetRange),
      clean_(body.message),
      clean_(body.pageUrl),
      'New',
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'server_error' });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

// Visiting the web app URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return json_({ ok: true, service: 'thedevscale enquiries webhook' });
}

function getSheet_() {
  var spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  var sheet = spreadsheet.getSheetByName(TAB_NAME) || spreadsheet.insertSheet(TAB_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops values like "=IMPORTXML(...)" from running as formulas, and caps length.
function clean_(value) {
  var text = value == null ? '' : String(value).slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
