// Captain Studio site: language switch, feature tour, latest release from GitHub.
(() => {
  'use strict';

  // ---- Settings ----------------------------------------------------------
  const REPO = 'BeaverTone/captain-studio';
  const SUPPORT_URL = 'https://ko-fi.com/beavertone';   // Ko-fi page (the Support section links to it).
  // Comments of the beta page: the public Web3Forms key made by the owner on web3forms.com (each comment goes to
  // the owner's e-mail; the key is safe to show). Empty = the page shows the link to GitHub Issues instead of the form.
  const COMMENT_KEY = '';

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
    document.title = root.dataset[lang === 'fr' ? 'titleFr' : 'titleEn'] || (lang === 'fr' ? 'Captain Studio · Éditeur live pour MIDI Captain STD' : 'Captain Studio · Live editor for the MIDI Captain STD');
    renderRelease();
    renderBeta();
    renderComment();
    if (typeof renderDevices === 'function') renderDevices();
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

  // ---- Beta page: newest pre-release that has an app file --------------------
  // The page already holds the link of the version it was published with; this refreshes it for a newer one.
  let beta = null;
  function renderBeta() {
    if (!beta) return;
    $$('[data-beta="version"]').forEach((el) => { el.textContent = beta.version; });
    $$('[data-beta="size"]').forEach((el) => { el.textContent = mb(beta.size); });
    $$('[data-beta-dl]').forEach((a) => { a.href = beta.url; });
  }
  async function loadBeta() {
    if (!document.querySelector('[data-beta-dl]')) return;
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      for (const r of await res.json()) {
        const app = r.prerelease && !r.draft && (r.assets || []).find((a) => kind(a.name) === 'app');
        if (app) { beta = { version: r.tag_name.replace(/^v/i, ''), size: app.size, url: app.browser_download_url }; renderBeta(); return; }
      }
    } catch (e) { /* offline: the page keeps its own link */ }
  }

  // ---- Comments (beta page) --------------------------------------------------
  const form = document.querySelector('[data-comment]');
  const SAY = {
    soon: { fr: 'Les commentaires ouvrent bientôt.', en: 'Comments open soon.' },
    name: { fr: 'Écris ton nom ou un pseudo.', en: 'Write your name or a nickname.' },
    message: { fr: 'Écris ton commentaire.', en: 'Write your comment.' },
    sending: { fr: 'Envoi en cours…', en: 'Sending…' },
    sent: { fr: 'Merci ! Ton commentaire est envoyé.', en: 'Thank you! Your comment was sent.' },
    busy: { fr: 'Trop d’envois en ce moment. Ton texte est encore là : réessaie plus tard.', en: 'Too many messages right now. Your text is still here: try again later.' },
    failed: { fr: 'L’envoi n’a pas marché. Ton texte est encore là : vérifie ta connexion, puis réessaie.', en: 'It could not be sent. Your text is still here: check your connection, then try again.' },
  };
  let said = COMMENT_KEY ? null : 'soon', sending = false;
  function renderComment() {
    if (!form) return;
    const out = form.querySelector('[data-comment-msg]');
    out.textContent = said ? SAY[said][root.lang === 'fr' ? 'fr' : 'en'] : '';
    out.className = `comment-msg${said === 'sent' ? ' ok' : ['name', 'message', 'busy', 'failed'].includes(said) ? ' bad' : ''}`;
    for (const el of form.elements) el.disabled = !COMMENT_KEY || (sending && el.type === 'submit');
  }
  const say = (what) => { said = what; renderComment(); };
  if (form && COMMENT_KEY) { form.hidden = false; $$('[data-comment-wait]').forEach((el) => { el.hidden = true; }); }
  if (form) {
    form.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); if (!sending && said) say(null); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!COMMENT_KEY || sending) return;
      const f = form.elements, name = f.name.value.trim(), message = f.message.value.trim();
      for (const [el, value] of [[f.name, name], [f.message, message]]) {
        if (value) continue;
        el.setAttribute('aria-invalid', 'true'); el.focus(); say(el.name); return;
      }
      if (f.website.value) { say('sent'); return; }          // a field people cannot see: only robots fill it
      sending = true; say('sending');
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      let result = 'failed';
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', signal: stop.signal,
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: COMMENT_KEY, subject: `Captain Studio beta: ${name}`, from_name: 'Captain Studio beta',
            name, pedal: f.pedal.value || '-', message, language: root.lang, version: beta ? beta.version : '-',
          }),
        });
        const body = await res.json().catch(() => ({}));
        result = res.ok && body.success ? 'sent' : res.status === 429 ? 'busy' : 'failed';
      } catch (err) { /* offline or too slow: the text stays in the form */ }
      clearTimeout(timer);
      sending = false;
      if (result === 'sent') f.message.value = '';
      say(result);
    });
  }

  // ---- Device list (data/devices.json, made by tools/site_devices.mjs) ------
  // devices: [brandIndex, model, sources]; sources 1 = built in, 2 = MIDI Guide, 3 = both.
  const dev = { data: null, filter: 'all' };
  const devSearch = document.querySelector('[data-dev-search]');
  const devList = document.querySelector('[data-dev-list]');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tag = (src) => {
    const i = document.createElement('i');
    const lang = root.lang === 'fr' ? 'fr' : 'en';
    if (src === 3) { i.className = 'tg both'; i.textContent = '2 versions'; }
    else if (src === 1) { i.className = 'tg b'; i.textContent = lang === 'fr' ? 'Inclus' : 'Included'; }
    else { i.className = 'tg g'; i.textContent = 'MIDI Guide'; }
    return i;
  };
  function renderDevices() {
    if (!devList) return;
    const lang = root.lang === 'fr' ? 'fr' : 'en';
    if (devSearch) devSearch.placeholder = lang === 'fr' ? 'Rechercher une marque ou un modèle (ex. « strymon », « quad cortex »)' : 'Search a brand or a model (e.g. “strymon”, “quad cortex”)';
    if (!dev.data) return;
    const { brands, devices } = dev.data;
    const words = norm(devSearch ? devSearch.value : '').split(/\s+/).filter(Boolean);
    const keep = (d) => (dev.filter === 'all' || (d[2] & +dev.filter)) && words.every((w) => norm(`${brands[d[0]]} ${d[1]}`).includes(w));
    const groups = new Map();
    for (const d of devices) if (keep(d)) (groups.get(d[0]) || groups.set(d[0], []).get(d[0])).push(d);
    const frag = document.createDocumentFragment();
    let n = 0;
    for (const [b, list] of groups) {
      const box = document.createElement('div');
      box.className = 'dv-brand';
      const h = document.createElement('h4');
      const count = document.createElement('small');
      count.textContent = String(list.length);
      h.append(brands[b], count);
      const ul = document.createElement('ul');
      for (const d of list) {
        const li = document.createElement('li');
        li.append(d[1], tag(d[2]));
        ul.append(li);
      }
      box.append(h, ul);
      frag.append(box);
      n += list.length;
    }
    if (!n) {
      const p = document.createElement('p');
      p.className = 'dv-empty';
      p.textContent = lang === 'fr' ? 'Aucun appareil trouvé.' : 'No device found.';
      frag.append(p);
    }
    devList.replaceChildren(frag);
    const c = document.querySelector('[data-dev-count]');
    if (c) c.textContent = lang === 'fr' ? `${n} appareil${n > 1 ? 's' : ''} · ${groups.size} marque${groups.size > 1 ? 's' : ''}` : `${n} device${n === 1 ? '' : 's'} · ${groups.size} brand${groups.size === 1 ? '' : 's'}`;
  }
  if (devList) {
    let t = 0;
    if (devSearch) devSearch.addEventListener('input', () => { clearTimeout(t); t = setTimeout(renderDevices, 120); });
    $$('[data-dev-filter]').forEach((b) => b.addEventListener('click', () => {
      dev.filter = b.dataset.devFilter;
      $$('[data-dev-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderDevices();
    }));
    fetch('data/devices.json').then((r) => (r.ok ? r.json() : null)).then((data) => {
      if (!data) return;
      dev.data = data;
      const builtin = data.devices.filter((d) => d[2] & 1);
      $$('[data-dev="total"]').forEach((el) => { el.textContent = String(data.devices.length); });
      $$('[data-dev="builtin"]').forEach((el) => { el.textContent = String(builtin.length); });
      $$('[data-dev="builtinBrands"]').forEach((el) => { el.textContent = String(new Set(builtin.map((d) => d[0])).size); });
      renderDevices();
    }).catch(() => { /* offline: the static numbers stay */ });
  }

  setLang(root.lang === 'fr' ? 'fr' : 'en', false);   // English unless the visitor chose French
  loadRelease();
  loadBeta();
})();
