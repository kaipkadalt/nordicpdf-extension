import { TOOLS } from './data.js';
const ORIGIN = 'https://www.nordicpdf.com';
const QUICK = ['/merge-pdf/', '/compress-pdf/', '/split-pdf/', '/pdf-to-word/', '/sign-pdf/', '/protect-pdf/'];
const lang = () => { const u = (chrome.i18n.getUILanguage() || 'en').toLowerCase(); return TOOLS[u] ? u : TOOLS[u.split('-')[0]] ? u.split('-')[0] : 'en'; };
const hasMenus = typeof chrome.contextMenus !== 'undefined'; // Firefox for Android neturi contextMenus
if (hasMenus) chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: 'root', title: 'NordicPDF', contexts: ['page', 'link'] });
    const l = lang(), en = TOOLS.en;
    for (const slug of QUICK) { const i = en.findIndex((t) => t.u === slug); if (i >= 0 && TOOLS[l][i]) chrome.contextMenus.create({ id: `t${i}`, parentId: 'root', title: TOOLS[l][i].n, contexts: ['page', 'link'] }); }
  });
});
if (hasMenus) chrome.contextMenus.onClicked.addListener((info) => {
  const m = /^t(\d+)$/.exec(String(info.menuItemId)); if (!m) return;
  const t = TOOLS[lang()][Number(m[1])]; if (t) chrome.tabs.create({ url: ORIGIN + t.u });
});
