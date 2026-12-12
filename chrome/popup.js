import { TOOLS, RTL } from './data.js';
const ui = (chrome.i18n.getUILanguage() || 'en').toLowerCase();
const lang = TOOLS[ui] ? ui : TOOLS[ui.split('-')[0]] ? ui.split('-')[0] : 'en';
const ORIGIN = 'https://www.nordicpdf.com';
const LABELS = { en: ['Search tools…', 'All tools', 'No tools found'], lt: ['Ieškoti įrankių…', 'Visi įrankiai', 'Nieko nerasta'], de: ['Tools suchen…', 'Alle Tools', 'Nichts gefunden'], es: ['Buscar herramientas…', 'Todas', 'Sin resultados'], fr: ['Rechercher…', 'Tous les outils', 'Aucun résultat'], it: ['Cerca strumenti…', 'Tutti', 'Nessun risultato'], pt: ['Pesquisar…', 'Todas', 'Nada encontrado'], pl: ['Szukaj narzędzi…', 'Wszystkie', 'Brak wyników'], tr: ['Araç ara…', 'Tüm araçlar', 'Sonuç yok'], id: ['Cari alat…', 'Semua alat', 'Tidak ditemukan'], ru: ['Поиск…', 'Все инструменты', 'Ничего не найдено'], ar: ['ابحث عن أداة…', 'كل الأدوات', 'لا نتائج'], ja: ['ツールを検索…', 'すべて', '見つかりません'], ko: ['도구 검색…', '전체', '결과 없음'], zh: ['搜索工具…', '全部工具', '无结果'] };
const [ph, allText, none] = LABELS[lang] || LABELS.en;
if (RTL.includes(lang)) document.documentElement.dir = 'rtl';
const q = document.getElementById('q'), list = document.getElementById('list'), all = document.getElementById('all');
q.placeholder = ph; all.textContent = allText; all.href = `${ORIGIN}${lang === 'en' ? '' : '/' + lang}/`;
const tools = TOOLS[lang];
function render(f = '') {
  const s = f.trim().toLowerCase();
  const items = tools.filter((t) => !s || t.n.toLowerCase().includes(s));
  list.innerHTML = '';
  if (!items.length) { const li = document.createElement('li'); li.className = 'empty'; li.textContent = none; list.append(li); return; }
  for (const t of items) { const li = document.createElement('li'), a = document.createElement('a'); a.href = ORIGIN + t.u; a.textContent = t.n; a.target = '_blank'; a.rel = 'noopener'; li.append(a); list.append(li); }
}
q.addEventListener('input', () => render(q.value));
render();
