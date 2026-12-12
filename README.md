# NordicPDF – Free PDF Tools (browser extension)

A small launcher extension for [NordicPDF](https://www.nordicpdf.com/), a free online toolbox with 28 PDF tools in 15 languages.

![NordicPDF extension](store/screenshot-1280x800.png)

## What it does

- The toolbar popup lists all 28 tools (merge, split, compress, convert to Word/Excel/PowerPoint/images, sign, protect, OCR and more) with search. Clicking a tool opens it on [nordicpdf.com](https://www.nordicpdf.com/) in a new tab.
- A right-click menu adds shortcuts to six popular tools.
- Tool names follow the browser language (English, Spanish, Portuguese, French, German, Italian, Polish, Turkish, Russian, Indonesian, Arabic, Japanese, Korean, Chinese, Lithuanian).

## Privacy

The extension requests only the `contextMenus` permission. It has no host permissions, no remote code, no analytics, and it does not collect or transmit any data. See the [privacy policy](https://www.nordicpdf.com/privacy-policy/).

## Folders

- `chrome/` – Manifest V3 build for Chrome, Edge, Opera and other Chromium browsers.
- `firefox/` – the same code with a Firefox manifest (background scripts, gecko id).

To try it locally in Chrome: open `chrome://extensions`, enable Developer mode, choose "Load unpacked" and select the `chrome` folder.

`data.js` (the tool list in each language) is generated from the NordicPDF website.

## Links

- Website: https://www.nordicpdf.com/
- All tools: https://www.nordicpdf.com/tools/
- Contact: https://www.nordicpdf.com/contact/
