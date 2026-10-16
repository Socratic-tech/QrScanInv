/**
 * QR to Sheets — Google Apps Script backend for index.html.
 *
 * Setup:
 *  1. Open the Google Sheet you want scans in, then Extensions > Apps Script.
 *  2. Replace the contents of Code.gs with this file and save.
 *  3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *  4. Copy the Web app URL into the scanner's Settings.
 *
 * Each scan adds a row: Received at | Scanned at (device) | QR content.
 * The JSON reply lets the scanner show "Saved" only when the row was really written.
 */
const SHEET_NAME = 'Scans';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const content = String(data.qrContent || '').slice(0, 5000);
    if (!content) return reply_({ ok: false, error: 'Empty scan' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(['Received at', 'Scanned at (device)', 'QR content']);

    // Prefix values that a spreadsheet would treat as a formula.
    const safe = /^[=+\-@]/.test(content) ? "'" + content : content;
    sheet.appendRow([new Date(), data.scannedAt || '', safe]);
    return reply_({ ok: true });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  }
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
