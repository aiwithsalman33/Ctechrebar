// Paste into the sheet: Extensions > Apps Script. Deploy > New deployment > Web app,
// Execute as: Me, Who has access: Anyone. The /exec URL is set in components/EnquiryForm.tsx (override with NEXT_PUBLIC_QUOTE_SHEET_URL).
const HEADERS = ["Submitted", "Sent via", "Project", "Location", "Type", "Tonnage", "Needed by", "Services", "Name", "Company", "Reply to", "Notes"];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  const d = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), d.via, d.project, d.location, d.type, d.tonnes, d.date, d.services, d.name, d.company, d.reply, d.notes]);
  return ContentService.createTextOutput("ok");
}
