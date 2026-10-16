# QR to Sheets (SheetScanner)

Scan QR codes with a phone or Chromebook camera and log each one as a row in a Google Sheet.

**Live:** https://socratic-tech.github.io/QrScanInv/

## Setup
1. In the Google Sheet you want to use, open **Extensions → Apps Script**.
2. Paste in [`Code.gs`](Code.gs), save, then **Deploy → New deployment → Web app** (Execute as: *Me*, Who has access: *Anyone*).
3. Open the scanner, tap the gear, and paste the Web app URL.

## Save status
- **Saved:** the sheet confirmed the row was written (needs the `Code.gs` in this repo).
- **Sent, not confirmed:** the scan reached Google but the script didn't reply. Older scripts behave this way.
- **Not sent, will retry:** no connection. The scan is kept on the device and retried automatically.
