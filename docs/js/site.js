// Captain Studio site: language switch, feature tour, latest release from GitHub.
(() => {
  'use strict';

  // ---- Settings ----------------------------------------------------------
  const REPO = 'BeaverTone/captain-studio';
  const SUPPORT_URL = 'https://ko-fi.com/beavertone';   // Ko-fi page (the Support section links to it).

  const root = document.documentElement;
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  // ---- Language ----------------------------------------------------------
  function setLang(lang, save) {
    root.lang = lang;
    if (save) { try { localStorage.setItem('cs-lang', lang); } catch (e) { /* storage unavailable */ } }
    $$('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    $$('img[data-shot]').forEach((img) => {
      const src = `img/${lang}/${img.dataset.shot}.webp`;
      if (!img.getAttribute('src').endsWith(src)) img.src = src;
    });
    $$('[data-alt-fr]').forEach((img) => { img.alt = img.dataset[lang === 'fr' ? 'altFr' : 'altEn']; });
    document.title = lang === 'fr' ? 'Captain Studio · Éditeur live pour MIDI Captain STD' : 'Captain Studio · Live editor for the MIDI Captain STD';
    renderRelease();
  }
  $$('[data-set-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.setLang, true)));

  // ---- Feature tour (tabs, arrow keys move between them) -------------------
  const tabs = $$('[data-tour] [role="tab"]');
  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    if (window.matchMedia('(max-width: 960px)').matches) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, false));
    t.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      else if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
    });
  });

  // ---- Support link ------------------------------------------------------
  if (SUPPORT_URL) $$('[data-support]').forEach((a) => { a.href = SUPPORT_URL; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; });

  // ---- Latest release ----------------------------------------------------
  // Reads the latest GitHub release so the page never needs editing for a new version.
  // Without network or over the API limit, the links fall back to the Releases page.
  let release = null;
  const mb = (n) => (n / 1048576).toLocaleString(root.lang === 'fr' ? 'fr-CA' : 'en-US', { maximumFractionDigits: 0 }) + (root.lang === 'fr' ? ' Mo' : ' MB');
  const kind = (name) => /sha256/i.test(name) ? 'sums' : /firmware/i.test(name) ? 'fw' : /\.(zip|exe|msi)$/i.test(name) ? 'app' : 'other';
  const describe = {
    app: { fr: 'L’application, le firmware Studio mode et le manuel', en: 'The app, the Studio mode firmware and the manual' },
    fw: { fr: 'Le firmware Studio mode seul (déjà inclus dans l’app)', en: 'Studio mode firmware only (already in the app)' },
    sums: { fr: 'Empreintes pour vérifier les fichiers', en: 'Checksums to verify the files' },
    other: { fr: '', en: '' },
  };

  function renderRelease() {
    if (!release) return;
    const lang = root.lang === 'fr' ? 'fr' : 'en';
    const assets = release.assets.slice().sort((a, b) => ['app', 'fw', 'sums', 'other'].indexOf(kind(a.name)) - ['app', 'fw', 'sums', 'other'].indexOf(kind(b.name)));
    const app = assets.find((a) => kind(a.name) === 'app');
    const fw = assets.find((a) => kind(a.name) === 'fw');
    const version = release.tag_name.replace(/^v/i, '');
    const date = new Date(release.published_at).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    // Firmware version: from its own file if any, else from the release title (« … + firmware 0.9.8 »).
    const fwVersion = (fw && (fw.name.match(/(\d+\.\d+\.\d+)/) || [])[1]) || ((release.name || '').match(/firmware\s+(\d+\.\d+\.\d+)/i) || [])[1];

    $$('[data-rel="version"]').forEach((el) => { el.textContent = version; });
    $$('[data-rel="date"]').forEach((el) => { el.textContent = date; });
    if (fwVersion) $$('[data-rel="fw"]').forEach((el) => { el.textContent = fwVersion; });
    if (app) {
      $$('[data-rel="size"]').forEach((el) => { el.textContent = mb(app.size); });
      $$('[data-dl-app]').forEach((a) => { a.href = app.browser_download_url; });
    }
    $$('[data-rel-show]').forEach((el) => { el.hidden = false; });

    const body = document.querySelector('[data-assets]');
    if (body) {
      body.replaceChildren(...assets.map((a) => {
        const tr = document.createElement('tr');
        const name = document.createElement('td');
        const link = document.createElement('a');
        link.href = a.browser_download_url;
        link.textContent = a.name;
        name.append(link);
        const what = document.createElement('td');
        what.textContent = describe[kind(a.name)][lang];
        const size = document.createElement('td');
        size.className = 'size';
        size.textContent = a.size > 1048576 ? mb(a.size) : (a.size / 1024).toFixed(1).replace('.', lang === 'fr' ? ',' : '.') + (lang === 'fr' ? ' Ko' : ' KB');
        tr.append(name, what, size);
        return tr;
      }));
    }
  }

  async function loadRelease() {
    const KEY = 'cs-release-2';   // bumped when the cached shape changes
    try {
      const cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (cached && Date.now() - cached.t < 10 * 60 * 1000) { release = cached.r; renderRelease(); return; }
    } catch (e) { /* ignore */ }
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const r = await res.json();
      release = {
        tag_name: r.tag_name, name: r.name, published_at: r.published_at,
        assets: (r.assets || []).map((a) => ({ name: a.name, size: a.size, browser_download_url: a.browser_download_url })),
      };
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), r: release })); } catch (e) { /* ignore */ }
      renderRelease();
    } catch (e) { /* offline: keep the Releases page links */ }
  }

  setLang(root.lang === 'fr' ? 'fr' : 'en', false);   // English unless the visitor chose French
  loadRelease();
})();
