/**
 * Chérie Glow: receives orders from /api/order and adds one row per order.
 * Paste into Google Sheets: Extensions → Apps Script, then Deploy → New deployment → Web app.
 */
const SHEET_NAME = "Orders";
const HEADERS = ["Date", "Name", "Phone", "City", "Offer", "Flavors", "Total (MAD)", "Status"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // two orders at the same second won't overwrite each other
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    sheet.appendRow([
      new Date(),
      data.name || "",
      "'" + (data.phone || ""), // keep the leading 0 of Moroccan numbers
      data.city || "",
      data.offer || "",
      data.flavors || "",
      data.total || "",
      "New",
    ]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
