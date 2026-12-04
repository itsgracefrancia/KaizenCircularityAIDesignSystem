/* Circularity AI Design System: site renderer.
   Plain JavaScript, no build step and no dependencies.
   The content lives in /content (Markdown and JSON). See "Maintain this site". */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ helpers */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const slugify = (s) => String(s).toLowerCase().replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : String(iso || '');
  };

  const S = { site: null, comps: null, tok: {}, tmap: new Map(), cache: new Map(), index: [], open: new Set(), io: null, renderId: 0, sel: 0 };

  /* ------------------------------------------------------------------ icons
     Google's Material icons as inline SVG, so the chrome and the examples work
     offline. Entries on the 24-unit grid are Material Icons shapes; entries on
     the 960-unit grid are Material Symbols (Outlined), the set the library uses.
     Names not listed here fall back to the Material Symbols font. */
  const ICONS = {
    dehaze: 'M2 15.5v2h20v-2H2zm0-5v2h20v-2H2zm0-5v2h20v-2H2z',
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    chevron_right: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    chevron_left: 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z',
    expand_more: 'M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z',
    arrow_drop_down: 'M7 10l5 5 5-5z',
    keyboard_double_arrow_left: 'M17.59 18 19 16.59 14.42 12 19 7.41 17.59 6l-6 6zM11 18l1.41-1.41L7.83 12l4.58-4.59L11 6l-6 6z',
    keyboard_double_arrow_right: 'M6.41 6 5 7.41 9.58 12 5 16.59 6.41 18l6-6zM13 6l-1.41 1.41L16.17 12l-4.58 4.59L13 18l6-6z',
    add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    remove: 'M19 13H5v-2h14v2z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    close_small: ['M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z', '-4 -4 32 32'],
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    more_horiz: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    more_vert: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    open_in_new: 'M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
    content_copy: 'M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    delete_forever: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    arrow_forward: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
    info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
    warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
    check_circle: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    cancel: 'M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z',
    devices: 'M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z',
    code: 'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
    notifications: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
    calendar_month: 'M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z',
    schedule: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    error: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z',
    description: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    /* Material Symbols (Outlined, weight 400), from Google's 24 px SVG files: the set the library uses. */
    arrow_left_alt: ['M400-240 160-480l240-240 56 58-142 142h486v80H314l142 142-56 58Z', '0 -960 960 960'],
    chat_bubble: ['M80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z', '0 -960 960 960'],
    computer: ['M40-120v-80h880v80H40Zm120-120q-33 0-56.5-23.5T80-320v-440q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v440q0 33-23.5 56.5T800-240H160Zm0-80h640v-440H160v440Zm0 0v-440 440Z', '0 -960 960 960'],
    dark_mode: ['M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z', '0 -960 960 960'],
    encrypted: ['M420-360h120l-23-129q20-10 31.5-29t11.5-42q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 23 11.5 42t31.5 29l-23 129Zm60 280q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z', '0 -960 960 960'],
    house: ['M200-160v-366L88-440l-48-64 440-336 160 122v-82h120v174l160 122-48 64-112-86v366H520v-240h-80v240H200Zm80-80h80v-240h240v240h80v-347L480-739 280-587v347Zm120-319h160q0-32-24-52.5T480-632q-32 0-56 20.5T400-559Zm-40 319v-240h240v240-240H360v240Z', '0 -960 960 960'],
    key_vertical: ['M443.5-736.5Q467-760 500-760t56.5 23.5Q580-713 580-680t-23.5 56.5Q533-600 500-600t-56.5-23.5Q420-647 420-680t23.5-56.5ZM500 0 320-180l60-80-60-80 60-85v-47q-54-32-87-86.5T260-680q0-100 70-170t170-70q100 0 170 70t70 170q0 67-33 121.5T620-472v352L500 0ZM340-680q0 56 34 98.5t86 56.5v125l-41 58 61 82-55 71 75 75 40-40v-371q52-14 86-56.5t34-98.5q0-66-47-113t-113-47q-66 0-113 47t-47 113Z', '0 -960 960 960'],
    light_mode: ['M565-395q35-35 35-85t-35-85q-35-35-85-35t-85 35q-35 35-35 85t35 85q35 35 85 35t85-35Zm-226.5 56.5Q280-397 280-480t58.5-141.5Q397-680 480-680t141.5 58.5Q680-563 680-480t-58.5 141.5Q563-280 480-280t-141.5-58.5ZM200-440H40v-80h160v80Zm720 0H760v-80h160v80ZM440-760v-160h80v160h-80Zm0 720v-160h80v160h-80ZM256-650l-101-97 57-59 96 100-52 56Zm492 496-97-101 53-55 101 97-57 59Zm-98-550 97-101 59 57-100 96-56-52ZM154-212l101-97 55 53-97 101-59-57Zm326-268Z', '0 -960 960 960'],
    lock: ['M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm296.5-143.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z', '0 -960 960 960'],
    logout: ['M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z', '0 -960 960 960'],
    mail: ['M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z', '0 -960 960 960'],
    settings: ['m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z', '0 -960 960 960'],
    today: ['M289-329q-29-29-29-71t29-71q29-29 71-29t71 29q29 29 29 71t-29 71q-29 29-71 29t-71-29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z', '0 -960 960 960'],
  };
  const icon = (name, cls = '', style = '') => {
    const def = ICONS[name];
    const st = style ? ` style="${esc(style)}"` : '';
    if (!def) return `<span class="msym ${esc(cls)}"${st} aria-hidden="true">${esc(name)}</span>`;
    const [d, vb] = Array.isArray(def) ? def : [def, '0 0 24 24'];
    return `<svg class="i ${esc(cls)}"${st} viewBox="${vb}" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  };
  // An <i data-i> keeps its style (a size or colour) when it becomes the drawn icon.
  const hydrateIcons = (root) => $$('i[data-i]', root).forEach((el) => {
    el.outerHTML = icon(el.getAttribute('data-i'), el.className.replace(/(^|\s)i(\s|$)/, ' ').trim(), el.getAttribute('style') || '');
  });

  /* ------------------------------------------------------------------ loading */
  const load = async (path, type = 'text') => {
    const key = `${type}:${path}`;
    if (S.cache.has(key)) return S.cache.get(key);
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Couldn't load ${path} (${res.status})`);
    const val = type === 'json' ? await res.json() : await res.text();
    S.cache.set(key, val);
    return val;
  };

  function parseFront(txt) {
    txt = String(txt).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    const m = txt.match(/^---\s*\n([\s\S]*?)\n---\s*(\n|$)/);
    if (!m) return { front: {}, body: txt };
    const front = {};
    m[1].split('\n').forEach((line) => {
      const i = line.indexOf(':');
      if (i > 0) front[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2');
    });
    return { front, body: txt.slice(m[0].length) };
  }

  /* ------------------------------------------------------------------ tokens → CSS variables */
  const cssVar = (name) => '--' + String(name).trim().replace(/[/\s]+/g, '-');
  const isAlias = (v) => /^(→|->)/.test(String(v).trim());
  const aliasTarget = (v) => String(v).trim().replace(/^(→|->)\s*/, '').replace(/\s*\(.*\)\s*$/, '');
  function cssValue(v, unit) {
    v = String(v).trim();
    if (isAlias(v)) return `var(${cssVar(aliasTarget(v))})`;
    const m = v.match(/^#([0-9a-f]{6})\s+a([\d.]+)$/i);
    if (m) { const n = parseInt(m[1], 16); return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${m[2]})`; }
    if (unit && /^-?\d+(\.\d+)?$/.test(v)) return v + unit;
    return v;
  }
  function resolveColour(v, mode, depth = 0) {
    if (depth < 6 && isAlias(v)) {
      const t = S.tmap.get(aliasTarget(v));
      return t ? resolveColour(mode === 'dark' ? t.dark : t.light, mode, depth + 1) : 'transparent';
    }
    return String(v).trim();
  }
  function resolveSpace(v, depth = 0) {
    if (depth < 6 && isAlias(v)) {
      const t = (S.tok.spacing.tokens || []).find((x) => x.name === aliasTarget(v));
      return t ? resolveSpace(t.value, depth + 1) : 0;
    }
    return parseFloat(v) || 0;
  }
  function buildTokenCSS() {
    const L = [], D = [];
    S.tok.colour.groups.forEach((g) => g.tokens.forEach((t) => {
      L.push(`${cssVar(t.name)}:${cssValue(t.light)};`);
      D.push(`${cssVar(t.name)}:${cssValue(t.dark)};`);
    }));
    (S.tok.spacing.tokens || []).forEach((t) => L.push(`${cssVar(t.name)}:${cssValue(t.value, 'px')};`));
    let st = $('#ds-tokens');
    if (!st) { st = document.createElement('style'); st.id = 'ds-tokens'; document.head.appendChild(st); }
    st.textContent = `:root{${L.join('')}}[data-theme="dark"]{${D.join('')}}`;
  }

  /* ------------------------------------------------------------------ theme */
  const themePref = () => { try { return localStorage.getItem('ds-theme') || 'system'; } catch (e) { return 'system'; } };
  function applyTheme(pref) {
    try { localStorage.setItem('ds-theme', pref); } catch (e) { /* private mode */ }
    const dark = pref === 'dark' || (pref === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    $$('#theme-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === pref)));
  }

  /* ------------------------------------------------------------------ phases */
  const PHASES = {
    planned: ['neutral', 'Planned'], draft: ['neutral', 'Draft'], review: ['information', 'In review'],
    ready: ['success', 'Ready'], caution: ['warning', 'Caution'], deprecated: ['danger', 'Deprecated'],
  };
  // Older tone names, still accepted in {{status:…}} and {{lozenge:…}}.
  const LOZENGE_ALIASES = { complete: 'success', progress: 'information', error: 'danger' };
  function statusPill(status, quiet) {
    status = status || 'draft';
    if (status === 'ready' || (quiet && status === 'draft')) return '';
    const [v, label] = PHASES[status] || PHASES.draft;
    return `<span class="ds-lozenge ds-lozenge--${v}">${label}</span>`;
  }

  /* ------------------------------------------------------------------ routes */
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, '');
    try { h = decodeURIComponent(h); } catch (e) { /* keep raw */ }
    let anchor = null;
    const qi = h.indexOf('?');
    if (qi >= 0) { anchor = new URLSearchParams(h.slice(qi + 1)).get('s'); h = h.slice(0, qi); }
    h = h.replace(/\/+$/, '');
    return { path: h || 'get-started', anchor };
  }
  const allPages = () => S.site.sections.flatMap((sec) => sec.pages.map((p) => Object.assign({ section: sec.id }, p)));
  const findPage = (path) => allPages().find((p) => p.path === path);
  const findComp = (slug) => S.comps.components.find((c) => c.slug === slug);
  const sectionLabel = (id) => (S.site.sections.find((s) => s.id === id) || {}).label || '';
  function routeLive(url) {
    const p = String(url).replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
    const pg = findPage(p);
    if (pg) return pg.status !== 'planned';
    const m = p.match(/^components\/([^/]+)(?:\/(examples|specs|usage|changelog))?$/);
    if (m) { const c = findComp(m[1]); return !!c && c.status !== 'planned'; }
    return false;
  }

  /* ------------------------------------------------------------------ inline Markdown */
  function linkHtml(text, url) {
    const label = esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    if (/^#\//.test(url)) {
      if (!routeLive(url)) return `<span class="link-planned" title="Not written yet">${label}</span>`;
      return `<a href="${esc(url)}">${label}</a>`;
    }
    if (/^https?:/i.test(url)) return `<a class="ext" href="${esc(url)}" target="_blank" rel="noopener">${label}${icon('open_in_new')}</a>`;
    // Only http(s), mailto and relative links become links; javascript:, data: and other schemes stay text.
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^mailto:/i.test(url)) return label;
    return `<a href="${esc(url)}">${label}</a>`;
  }
  function inlineShort(kind, a, b) {
    switch (kind) {
      case 'status':
      case 'lozenge': {
        const mods = a.split(/\s+/);
        const tone = LOZENGE_ALIASES[mods[0]] || mods[0];
        return `<span class="ds-lozenge ds-lozenge--${esc(tone)}${mods.includes('noled') ? ' ds-lozenge--no-led' : ''}">${esc(b || a)}</span>`;
      }
      case 'tag': return `<span class="ds-tag">${esc(a)}</span>`;
      case 'tag-active': return `<span class="ds-tag ds-tag--active">${esc(a)}</span>`;
      case 'icon': return icon(a);
      case 'kbd': return `<kbd>${esc(a)}</kbd>`;
      case 'decision': return `<span class="dec">${icon('check_circle')}Decision, ${esc(a)}</span>`;
      case 'token': {
        const t = S.tmap.get(a);
        const sw = t ? `<span class="swatch swatch--sm"><i style="background:${esc(cssValue(`→ ${a}`))}"></i></span>` : '';
        return `<span class="tok-inline">${sw}<code>${esc(a)}</code></span>`;
      }
      default: return esc(a);
    }
  }
  function inline(src) {
    let s = String(src == null ? '' : src);
    const keep = [];
    const stash = (html) => `\u0001${keep.push(html) - 1}\u0002`;
    s = s.replace(/`([^`]+)`/g, (_, c) => stash(`<code>${esc(c)}</code>`));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => stash(linkHtml(t, u)));
    s = s.replace(/\{\{\s*(lozenge|status|tag|tag-active|icon|kbd|decision|token)\s*:\s*([^}|]+?)\s*(?:\|\s*([^}]+?)\s*)?\}\}/g,
      (_, k, a, b) => stash(inlineShort(k, a, b)));
    s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/~~([^~]+)~~/g, '<del>$1</del>');
    for (let n = 0; n < 4 && /\u0001\d+\u0002/.test(s); n++) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
    return s;
  }

  /* ------------------------------------------------------------------ block Markdown */
  const hlink = (id) => `<a class="h-link" href="#" data-anchor="${id}" aria-label="Copy a link to this section">#</a>`;
  function heading(level, text, id) {
    id = id || slugify(text);
    return `<h${level} id="${id}" class="anchor-h">${inline(text)}${hlink(id)}</h${level}>`;
  }
  function splitRow(r) {
    const s = r.trim().replace(/^\|/, '').replace(/\|$/, '');
    const cells = [];
    let cur = '', code = false, short = false;
    for (let k = 0; k < s.length; k++) {
      const ch = s[k];
      if (ch === '\\' && s[k + 1] === '|') { cur += '|'; k++; continue; }
      if (ch === '`') code = !code;
      // A | inside {{lozenge:…|…}} belongs to the shortcode, not the table.
      if (!code && ch === '{' && s[k + 1] === '{') short = true;
      if (!code && ch === '}' && s[k + 1] === '}') short = false;
      if (ch === '|' && !code && !short) { cells.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  }
  function table(rows) {
    const head = splitRow(rows[0]);
    let body = rows.slice(1);
    if (body.length && /^\s*\|?\s*:?-{2,}/.test(body[0])) body = body.slice(1);
    return `<div class="doc-table-wrap"><table class="doc-table"><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead>`
      + `<tbody>${body.map((r) => `<tr>${splitRow(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function listItem(text) {
    const box = text.match(/^\[( |x)\]\s+(.*)$/i);
    if (box) return `<li class="check-item"><span class="cb${box[1].trim() ? ' is-on' : ''}"></span>${inline(box[2])}</li>`;
    return `<li>${inline(text)}</li>`;
  }
  function list(lines) {
    const ordered = /^\s*\d+\.\s/.test(lines[0]);
    const items = [];
    lines.forEach((l) => {
      const m = l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
      const last = items[items.length - 1];
      if (!m) {
        if (last) { const tgt = last.subs.length ? last.subs[last.subs.length - 1] : last; tgt.text += ' ' + l.trim(); }
        return;
      }
      if (m[1].length >= 2 && last) last.subs.push({ text: m[3], subs: [], ordered: /\d/.test(m[2]) });
      else items.push({ text: m[3], subs: [] });
    });
    const tag = ordered ? 'ol' : 'ul';
    return `<${tag}${items.some((i) => /^\[( |x)\]/i.test(i.text)) ? ' class="checklist"' : ''}>` + items.map((it) => {
      const sub = it.subs.length ? `<${it.subs[0].ordered ? 'ol' : 'ul'}>${it.subs.map((s) => listItem(s.text)).join('')}</${it.subs[0].ordered ? 'ol' : 'ul'}>` : '';
      return listItem(it.text).replace(/<\/li>$/, `${sub}</li>`);
    }).join('') + `</${tag}>`;
  }
  const dedent = (txt) => {
    const lines = txt.replace(/^\n+|\s+$/g, '').split('\n');
    const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
    return lines.map((l) => l.slice(pad)).join('\n');
  };
  function exampleBlock(title, html) {
    const block = /\{block\}/.test(title);
    title = title.replace(/\{block\}/g, '').trim();
    return `<div class="example"><div class="example__preview ds${block ? ' is-block' : ''}">${html}</div>`
      + `<div class="example__bar"><span class="example__name">${esc(title || 'Example')}</span><span class="example__actions">`
      + `<button class="doc-btn" data-act="code">${icon('code')}<span>Show code</span></button>`
      + `<button class="doc-btn" data-act="copy">${icon('content_copy')}<span>Copy</span></button></span></div>`
      + `<pre class="code example__code"><code>${esc(dedent(html))}</code></pre></div>`;
  }
  function ddCard(kind, text) {
    const parts = text.split(/\n\s*---\s*\n/);
    const preview = parts.length > 1 ? parts[0] : '';
    const caption = parts.length > 1 ? parts.slice(1).join('\n') : parts[0];
    return `<figure class="dd dd--${kind}">${preview.trim() ? `<div class="dd__preview ds">${preview}</div>` : ''}`
      + `<figcaption class="dd__caption"><div class="dd__label">${icon(kind === 'do' ? 'check_circle' : 'cancel')}${kind === 'do' ? 'Do' : 'Don’t'}</div>${md(caption)}</figcaption></figure>`;
  }
  const MSG = { note: ['info', 'Note'], caution: ['warning', 'Caution'], decision: ['check_circle', 'Decision'], platform: ['devices', 'Platform'] };
  function msgBlock(kind, title, bodyHtml) {
    const [ic, label] = MSG[kind] || MSG.note;
    return `<div class="msg msg--${MSG[kind] ? kind : 'note'}"><span class="msg__icon">${icon(ic)}</span><div class="msg__body">`
      + `<div class="msg__label">${esc(label)}</div>${title ? `<div class="msg__title">${inline(title)}</div>` : ''}${bodyHtml}</div></div>`;
  }
  const parseArgs = (s) => {
    const o = {};
    String(s || '').replace(/([\w-]+)=("([^"]*)"|'([^']*)'|(\S+))/g, (_, k, __, a, b, c) => { o[k] = a != null ? a : b != null ? b : c; return ''; });
    return o;
  };

  function md(src) {
    const lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    const special = (l) => /^(#{1,4}\s|```|~~~|:::|\s*\||\s*[-*]\s+|\s*\d+\.\s+|\{\{[^}]*\}\}\s*$|\s*<)/.test(l);
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (!line.trim()) { i++; continue; }
      if ((m = line.match(/^(```|~~~)\s*([\w-]*)\s*(.*)$/))) {
        const fence = m[1], lang = m[2] || '', title = m[3] || '';
        const close = new RegExp(`^${fence}\\s*$`);
        const buf = [];
        i++;
        while (i < lines.length && !close.test(lines[i])) buf.push(lines[i++]);
        i++;
        if (lang === 'example') out.push(exampleBlock(title, buf.join('\n')));
        else out.push(`<pre class="${lang === 'tree' ? 'tree' : 'code'}"><code>${esc(buf.join('\n'))}</code></pre>`);
        continue;
      }
      if ((m = line.match(/^:::\s*(\w+)\s*(.*)$/))) {
        if (m[1] === 'do' || m[1] === 'dont') {
          const cards = [];
          while (i < lines.length) {
            const mm = lines[i].match(/^:::\s*(do|dont)\s*$/);
            if (!mm) { if (!lines[i].trim()) { i++; continue; } break; }
            const buf = [];
            i++;
            while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]);
            i++;
            cards.push(ddCard(mm[1], buf.join('\n')));
          }
          out.push(`<div class="dd-grid">${cards.join('')}</div>`);
          continue;
        }
        const kind = m[1], arg = m[2];
        const buf = [];
        i++;
        while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]);
        i++;
        out.push(msgBlock(kind, arg, md(buf.join('\n'))));
        continue;
      }
      if ((m = line.match(/^\{\{\s*([\w-]+)\s*(.*?)\s*\}\}\s*$/))) { out.push(shortcode(m[1], parseArgs(m[2]))); i++; continue; }
      if ((m = line.match(/^(#{2,4})\s+(.+?)\s*$/))) { out.push(heading(m[1].length, m[2])); i++; continue; }
      if (/^\s*\|/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) buf.push(lines[i++]);
        out.push(table(buf));
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const buf = [];
        while (i < lines.length && lines[i].trim() && (/^\s*([-*]|\d+\.)\s+/.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) buf.push(lines[i++]);
        out.push(list(buf));
        continue;
      }
      if (/^\s*</.test(line)) {
        const buf = [];
        while (i < lines.length && lines[i].trim()) buf.push(lines[i++]);
        out.push(buf.join('\n'));
        continue;
      }
      const buf = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !special(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
    return out.join('\n');
  }

  /* ------------------------------------------------------------------ shortcodes (built from the token files) */
  function shortcode(name, args) {
    switch (name) {
      case 'token-explorer': return tokenExplorer();
      case 'tokens': return tokenGroupTable(args.group);
      case 'spacing': return spacingTable();
      case 'type-styles': return typeTable();
      case 'radius': return radiusTable();
      case 'elevation': return elevationShow();
      case 'icons': return iconGallery();
      case 'icon-sizes': return iconSizes();
      case 'icon-meanings': return iconMeanings();
      case 'component-grid': return componentGrid();
      case 'section-cards': return sectionCards(args.section);
      case 'section-overview': return sectionOverview();
      default: return `<div class="msg msg--caution"><span class="msg__icon">${icon('warning')}</span><div class="msg__body"><div class="msg__label">Unknown block</div><p><code>{{${esc(name)}}}</code></p></div></div>`;
    }
  }
  const wrapTable = (head, rows, cls = '') => `<div class="doc-table-wrap"><table class="doc-table ${cls}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
  function valueCell(v, mode) {
    const shown = resolveColour(v, mode);
    return `<div class="tok-val"><span class="swatch"><i style="background:${esc(cssValue(shown))}"></i></span><span>${esc(v)}</span></div>`;
  }
  const copyBtn = (text, title = 'Copy name') => `<button class="copy-btn" data-copy="${esc(text)}" title="${esc(title)}" aria-label="${esc(title)}">${icon('content_copy')}</button>`;
  function tokenRows(tokens) {
    return tokens.map((t) => `<tr data-q="${esc(`${t.name} ${t.use || ''} ${t.light} ${t.dark}`.toLowerCase())}">`
      + `<td><span class="tok-name">${esc(t.name)}</span>${copyBtn(t.name)}${t.status ? ' ' + statusPill(t.status) : ''}${t.use ? `<div class="tok-use">${inline(t.use)}</div>` : ''}</td>`
      + `<td>${valueCell(t.light, 'light')}</td><td>${valueCell(t.dark, 'dark')}</td></tr>`);
  }
  const TOK_HEAD = ['Token and use', 'Light', 'Dark'];
  function tokenGroupTable(group) {
    const g = S.tok.colour.groups.find((x) => x.name === group);
    if (!g) return `<p>No token group “${esc(group)}”.</p>`;
    return (g.note ? `<p>${inline(g.note)}</p>` : '') + wrapTable(TOK_HEAD, tokenRows(g.tokens), 'tok-table');
  }
  function tokenExplorer() {
    const groups = S.tok.colour.groups;
    const chips = ['All'].concat(groups.map((g) => g.name));
    return `<div class="tok-toolbar"><div class="ds-input tok-search">${icon('search')}<input type="search" placeholder="Search by name, use or value" aria-label="Search tokens"></div>`
      + `<div class="ds-filterbar__chips tok-chips">${chips.map((c, k) => `<button class="ds-chip${k === 0 ? ' is-active' : ''}" data-group="${esc(c)}">${esc(c)}</button>`).join('')}</div>`
      + `<div class="tok-count" aria-live="polite"></div></div>`
      + groups.map((g) => `<section class="tok-group" data-group="${esc(g.name)}">${heading(2, g.name)}${g.note ? `<p>${inline(g.note)}</p>` : ''}${wrapTable(TOK_HEAD, tokenRows(g.tokens), 'tok-table')}</section>`).join('');
  }
  function spacingTable() {
    const sp = S.tok.spacing;
    return wrapTable(['Token', 'Value', 'Scale', 'Where'], sp.tokens.map((t) => {
      const px = resolveSpace(t.value);
      return `<tr><td><span class="tok-name">${esc(t.name)}</span>${copyBtn(t.name)}</td><td>${isAlias(t.value) ? `${esc(t.value)} (${px})` : esc(t.value)}</td>`
        + `<td><div class="space-bar" style="width:${px * 4}px" title="${px} px"></div></td><td>${inline(t.where)}</td></tr>`;
    }));
  }
  const WEIGHT = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
  const typeCss = (s) => `font-weight:${WEIGHT[s.weight] || 400};font-size:${s.size}px;line-height:1.25;`
    + (s.case === 'upper' ? 'text-transform:uppercase;' : '') + (s.tracking ? `letter-spacing:${s.tracking / 100}em;` : '')
    + (s.decoration ? `text-decoration:${s.decoration};` : '');
  const typeSpec = (s) => `${s.weight} ${s.size}` + (s.case === 'upper' ? ', UPPER' : s.case === 'title' ? ', Title case' : '')
    + (s.tracking ? `, +${s.tracking} %` : s.case === 'upper' ? ', 0' : '') + (s.decoration === 'line-through' ? ', struck' : s.decoration === 'underline' ? ', underlined' : '');
  function typeTable() {
    const t = S.tok.type;
    return wrapTable(['Style', 'Sample', 'Spec', 'Used for'], t.styles.map((s) => `<tr data-q="${esc(s.name)}">`
      + `<td><span class="tok-name">${esc(s.name)}</span>${copyBtn(s.name)}${s.status ? ' ' + statusPill(s.status) : ''}</td>`
      + `<td><span class="type-sample" style="${typeCss(s)}">${esc(s.sample || 'Sample')}</span></td>`
      + `<td style="white-space:nowrap">${esc(typeSpec(s))}</td><td>${inline(s.use)}</td></tr>`));
  }
  function radiusTable() {
    return wrapTable(['Radius', 'Shape', 'Where'], S.tok.radius.radii.map((r) => `<tr><td><strong>${esc(r.value)}</strong></td>`
      + `<td><div class="radius-demo" style="border-radius:${Math.min(+r.value, 22)}px"></div></td><td>${inline(r.where)}</td></tr>`));
  }
  const shadowCss = (e) => (e.colour ? `${e.x}px ${e.y}px ${e.blur}px var(${cssVar(e.colour)})` : 'none');
  function elevationShow() {
    const es = S.tok.elevation.styles;
    const cards = es.filter((e) => e.colour).map((e) => `<div class="elev-card" style="box-shadow:${shadowCss(e)}">${esc(e.name)}</div>`).join('');
    return `<div class="elev-grid">${cards}</div>` + wrapTable(['Style', 'Shadow', 'Colour', 'Where'], es.map((e) => `<tr>`
      + `<td><span class="tok-name">${esc(e.name)}</span>${e.status ? ' ' + statusPill(e.status) : ''}</td>`
      + `<td style="white-space:nowrap">${esc(e.shadow)}</td><td>${e.colour ? inlineShort('token', e.colour) : '—'}</td>`
      + `<td>${inline(e.where)}</td></tr>`));
  }
  function iconSizes() {
    return wrapTable(['Size', 'Pixels', 'Use'], S.tok.icons.sizes.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.px)}</td><td>${inline(s.use)}</td></tr>`));
  }
  function iconMeanings() {
    return wrapTable(['Icon', 'Name', 'Means'], S.tok.icons.meanings.map((m) => `<tr><td><span class="msym" style="font-size:22px;color:var(--icon-default)">${esc(m.icon)}</span></td><td><code>${esc(m.icon)}</code></td><td>${inline(m.meaning)}</td></tr>`));
  }
  function iconGallery() {
    const d = S.tok.icons;
    const brand = new Set(d.brand || []);
    return `<div class="tok-toolbar"><div class="ds-input tok-search icon-search">${icon('search')}<input type="search" placeholder="Search ${d.icons.length} icons" aria-label="Search icons"></div><div class="tok-count" aria-live="polite"></div></div>`
      + `<div class="msg msg--caution font-warning"><span class="msg__icon">${icon('warning')}</span><div class="msg__body"><div class="msg__label">Icon font didn't load</div><p>The gallery draws the icons with the Material Symbols font from Google Fonts. Without it you see the names only.</p></div></div>`
      + `<div class="icon-grid">${d.icons.map((n) => `<button class="icon-tile" data-copy="${esc(n)}" data-q="${esc(n)}" title="Copy “${esc(n)}”">`
      + (brand.has(n) ? `<span class="brand-ico">${esc(n.slice(0, 1).toUpperCase())}</span>` : `<span class="msym">${esc(n)}</span>`)
      + `<span>${esc(n)}</span></button>`).join('')}</div>`;
  }
  // A card is a link, so links inside its text become plain text (no nested links).
  const stripLinks = (s) => String(s || '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');
  function compCard(c) {
    const planned = c.status === 'planned';
    const tag = planned ? 'div' : 'a';
    return `<${tag} class="card${planned ? ' is-planned' : ''}"${planned ? '' : ` href="#/components/${esc(c.slug)}"`}>`
      + (c.thumb ? `<div class="card__thumb ds" aria-hidden="true">${c.thumb}</div>` : '')
      + `<div class="card__body"><div class="card__title">${esc(c.name)}${statusPill(c.status, true)}</div><div class="card__text">${inline(stripLinks(c.use))}</div></div></${tag}>`;
  }
  function componentGrid() {
    const { groups, components } = S.comps;
    return groups.map((g) => {
      const items = components.filter((c) => c.group === g);
      return items.length ? `${heading(2, g)}<div class="cards">${items.map(compCard).join('')}</div>` : '';
    }).join('');
  }
  function pageCard(p) {
    const planned = p.status === 'planned';
    const tag = planned ? 'div' : 'a';
    return `<${tag} class="card${planned ? ' is-planned' : ''}"${planned ? '' : ` href="#/${esc(p.path)}"`}><div class="card__body">`
      + `<div class="card__title">${esc(p.label)}${statusPill(p.status, true)}</div><div class="card__text">${inline(p.blurb || '')}</div></div></${tag}>`;
  }
  function sectionCards(id) {
    const sec = S.site.sections.find((s) => s.id === id);
    if (!sec) return '';
    return `<div class="cards">${sec.pages.slice(1).map(pageCard).join('')}</div>`;
  }
  function sectionOverview() {
    return `<div class="cards">${S.site.sections.filter((s) => s.id !== 'get-started').map((s) => pageCard({ path: s.pages[0].path, label: s.label, blurb: s.blurb })).join('')}</div>`;
  }

  /* ------------------------------------------------------------------ page shells */
  const editUrl = (file) => (file ? `${S.site.repo}/edit/${S.site.branch}/content/${file}` : null);
  const extLink = (url, label) => `<a class="ext" href="${esc(url)}" target="_blank" rel="noopener">${label}${icon('open_in_new')}</a>`;
  function pageHead({ title, lead, status, notice = '' }) {
    const pill = statusPill(status, false);
    return `<h1>${esc(title)}</h1>${lead ? `<p class="lead">${inline(lead)}</p>` : ''}`
      + (pill ? `<div class="meta">${pill}</div>` : '') + notice;
  }
  function shell({ head, tabs = '', body, wide = false, file = null }) {
    const e = editUrl(file);
    return `<div class="page${wide ? ' page--wide' : ''}"><header class="page-head">${head}</header>${tabs}`
      + `<article class="doc">${body}</article>${wide ? '' : '<nav class="toc" aria-label="Contents"></nav>'}`
      + `<footer class="footer"><span>${esc(S.site.name)} ${esc(S.site.title)} · v${esc(S.site.version)} · Updated ${esc(fmtDate(S.site.updated))}</span>`
      + `<span>${extLink(S.site.repo, 'GitHub repository')}${e ? ` · ${extLink(e, 'Edit this page')}` : ''}</span></footer></div>`;
  }
  const empty = (title, text) => `<div class="empty"><strong>${esc(title)}</strong>${inline(text)}</div>`;

  async function docPage(pg) {
    if (pg.status === 'planned' || !pg.file) {
      return shell({
        head: pageHead({ title: pg.label, lead: pg.blurb, status: pg.status || 'planned' }),
        body: empty('Not written yet', 'This page is in the framework but has no content yet. [Site framework](#/get-started/framework) says what goes here.'),
      });
    }
    const { front, body } = parseFront(await load(`content/${pg.file}`));
    return shell({
      head: pageHead({ title: front.title || pg.label, lead: front.lead || '', status: pg.status }),
      body: md(body), wide: front.layout === 'wide', file: pg.file,
    });
  }

  const TABS = [['examples', 'Examples'], ['specs', 'Specs'], ['usage', 'Usage'], ['changelog', 'Changelog']];
  function splitTabs(body) {
    const parts = {};
    let cur = null, buf = [];
    const flush = () => { if (cur) parts[cur] = buf.join('\n'); buf = []; };
    body.split('\n').forEach((l) => {
      const m = l.match(/^#\s+(Examples|Specs|Usage|Changelog)\s*$/i);
      if (m) { flush(); cur = m[1].toLowerCase(); } else if (cur) buf.push(l);
    });
    flush();
    return parts;
  }
  function specsAuto(c) {
    return c.variants ? heading(2, 'Variants and properties') + `<p>${inline(c.variants)}</p>` : '';
  }
  async function compPage(c, tab) {
    if (!TABS.some(([id]) => id === tab)) tab = 'examples';
    let front = {}, parts = {};
    if (c.doc) { const pf = parseFront(await load(`content/${c.doc}`)); front = pf.front; parts = splitTabs(pf.body); }
    const notice = front.notice ? msgBlock(front.noticeKind || 'note', front.noticeTitle || '', `<p>${inline(front.notice)}</p>`) : '';
    const head = pageHead({ title: c.name, lead: front.lead || c.use, status: c.status, notice });
    const tabs = `<nav class="tabs" aria-label="${esc(c.name)} tabs">${TABS.map(([id, label]) => `<a href="#/components/${esc(c.slug)}/${id}" class="${id === tab ? 'is-active' : ''}"${id === tab ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
    let body;
    if (tab === 'specs') body = (specsAuto(c) + (parts.specs ? md(parts.specs) : '')) || empty('No specs yet', 'Add the variants and properties to this component’s entry in `content/components.json`, and sizes and tokens in a `# Specs` section of its Markdown file.');
    else if (tab === 'usage') body = parts.usage ? md(parts.usage) : md(`## Usage\n\n${c.use}`) + empty('Usage guidance not written yet', 'Add the anatomy, best practices with Do and Don’t pairs, content guidelines and related links in a `# Usage` section of this component’s Markdown file.');
    else if (tab === 'changelog') body = parts.changelog ? md(parts.changelog) : empty('No changes recorded yet', 'Record dated changes and decisions in a `# Changelog` section of this component’s Markdown file.');
    else body = parts.examples ? md(parts.examples) : empty('No examples yet', 'Examples are HTML renditions of each variant, built from the tokens. Add them in an `# Examples` section of this component’s Markdown file.');
    return shell({ head, tabs, body: `<div class="tab-body">${body}</div>`, file: c.doc });
  }

  /* ------------------------------------------------------------------ navigation */
  function compEntries() {
    const { groups, components } = S.comps;
    return groups.flatMap((g) => components.filter((c) => c.group === g)
      .map((c) => ({ path: `components/${c.slug}`, label: c.name, status: c.status, group: g })));
  }
  function renderNav(activeSec, selected) {
    if (activeSec) S.open.add(activeSec);
    $('#sidebar').innerHTML = S.site.sections.map((sec) => {
      const open = S.open.has(sec.id);
      const entries = sec.id === 'components' ? sec.pages.concat(compEntries()) : sec.pages;
      let items = '', lastGroup = null;
      entries.forEach((p) => {
        if (p.group && p.group !== lastGroup) { items += `<div class="nav-group">${esc(p.group)}</div>`; lastGroup = p.group; }
        const pill = statusPill(p.status, true);
        if (p.status === 'planned') { items += `<span class="nav-item is-planned" title="Planned: not written yet">${esc(p.label)}${pill}</span>`; return; }
        const sel = p.path === selected;
        items += `<a class="nav-item${sel ? ' is-selected' : ''}" href="#/${esc(p.path)}"${sel ? ' aria-current="page"' : ''}>${esc(p.label)}${pill}</a>`;
      });
      return `<div class="nav-sec${open ? ' is-open' : ''}" data-sec="${esc(sec.id)}"><button class="nav-sec__head" aria-expanded="${open}">${icon('chevron_right')}<span>${esc(sec.label)}</span></button><div class="nav-sec__body">${items}</div></div>`;
    }).join('');
    const s = $('#sidebar .is-selected');
    if (s) s.scrollIntoView({ block: 'nearest' });
  }

  /* ------------------------------------------------------------------ contents list */
  function buildToc() {
    const toc = $('.toc');
    if (S.io) { S.io.disconnect(); S.io = null; }
    if (!toc) return;
    const hs = $$('.doc h2[id], .doc h3[id]').filter((h) => !h.closest('.example, .dd, .msg'));
    if (hs.length < 2) { toc.innerHTML = ''; return; }
    toc.innerHTML = '<p class="toc__title">Contents</p>' + hs.map((h) => `<a href="#" data-anchor="${h.id}" class="lvl${h.tagName[1]}">${esc(h.textContent.replace(/#$/, '').trim())}</a>`).join('');
    const links = new Map($$('a', toc).map((a) => [a.dataset.anchor, a]));
    S.io = new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove('is-active'));
        const a = links.get(e.target.id);
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    hs.forEach((h) => S.io.observe(h));
  }

  /* ------------------------------------------------------------------ search */
  function buildIndex() {
    const idx = [];
    S.site.sections.forEach((sec) => sec.pages.forEach((p) => {
      if (p.status === 'planned') return;
      idx.push({ title: p.label === 'Overview' ? sec.label : p.label, sub: [sec.label, p.blurb].filter(Boolean).join(' · '), kind: 'Page', href: `#/${p.path}` });
    }));
    const plain = (s) => stripLinks(s).replace(/`/g, '');
    S.comps.components.forEach((c) => { if (c.status !== 'planned') idx.push({ title: c.name, sub: `Component · ${plain(c.use)}`, kind: 'Component', href: `#/components/${c.slug}` }); });
    S.tok.colour.groups.forEach((g) => g.tokens.forEach((t) => idx.push({ title: t.name, sub: `${g.name} · ${t.use || ''} · ${t.light} / ${t.dark}`, kind: 'Colour', href: `#/foundations/tokens?s=${slugify(g.name)}` })));
    S.tok.spacing.tokens.forEach((t) => idx.push({ title: t.name, sub: `Spacing · ${t.value} · ${t.where}`, kind: 'Spacing', href: '#/foundations/spacing' }));
    S.tok.type.styles.forEach((t) => idx.push({ title: t.name, sub: `Text style · ${typeSpec(t)} · ${t.use}`, kind: 'Type', href: '#/foundations/typography' }));
    S.tok.icons.icons.forEach((n) => idx.push({ title: n, sub: 'Icon · Google Material Symbols', kind: 'Icon', href: '#/foundations/icons' }));
    S.index = idx;
  }
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const scored = [];
    const word = new RegExp(`^${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es)?\\b`);
    S.index.forEach((it) => {
      const t = it.title.toLowerCase(), s = it.sub.toLowerCase();
      let sc = t === q ? 100 : word.test(t) ? 90 : t.startsWith(q) ? 80 : t.includes(q) ? 60 : s.includes(q) ? 30 : 0;
      if (!sc) return;
      if (it.kind === 'Page' || it.kind === 'Component') sc += 6;
      scored.push([sc, it]);
    });
    return scored.sort((a, b) => b[0] - a[0]).slice(0, 14).map((x) => x[1]);
  }
  function runSearch() {
    const q = $('#search-input').value;
    const res = search(q);
    S.sel = 0;
    const box = $('#search-results');
    if (!q.trim()) { box.innerHTML = '<div class="no-results">Search pages, components, colour and spacing tokens, text styles and icons.</div>'; return; }
    box.innerHTML = res.length ? res.map((r, k) => `<a class="result${k === 0 ? ' is-active' : ''}" href="${esc(r.href)}"><span><span class="result__title">${esc(r.title)}</span><br><span class="result__sub">${esc(r.sub)}</span></span><span class="result__kind">${esc(r.kind)}</span></a>`).join('')
      : `<div class="no-results">No results for “${esc(q)}”.</div>`;
  }
  function openSearch() {
    $('#search-overlay').classList.add('is-open');
    const inp = $('#search-input');
    inp.value = '';
    runSearch();
    setTimeout(() => inp.focus(), 0);
  }
  const closeSearch = () => $('#search-overlay').classList.remove('is-open');
  function moveSel(d) {
    const rs = $$('#search-results .result');
    if (!rs.length) return;
    S.sel = (S.sel + d + rs.length) % rs.length;
    rs.forEach((r, k) => r.classList.toggle('is-active', k === S.sel));
    rs[S.sel].scrollIntoView({ block: 'nearest' });
  }

  /* ------------------------------------------------------------------ filters on token and icon pages */
  function filterTokens() {
    const root = $('.doc');
    if (!root || !$('.tok-group', root)) return;
    const q = ($('.tok-search input', root) || {}).value || '';
    const grp = ($('.tok-chips .is-active', root) || {}).dataset?.group || 'All';
    const needle = q.trim().toLowerCase();
    let n = 0;
    $$('.tok-group', root).forEach((sec) => {
      const inGroup = grp === 'All' || sec.dataset.group === grp;
      let vis = 0;
      $$('tbody tr', sec).forEach((tr) => { const ok = inGroup && (!needle || tr.dataset.q.includes(needle)); tr.style.display = ok ? '' : 'none'; if (ok) vis++; });
      sec.style.display = vis ? '' : 'none';
      n += vis;
    });
    const c = $('.tok-count', root);
    if (c) c.textContent = `${n} token${n === 1 ? '' : 's'}`;
  }
  function filterIcons() {
    const root = $('.doc');
    const inp = root && $('.icon-search input', root);
    if (!inp) return;
    const q = inp.value.trim().toLowerCase();
    let n = 0;
    $$('.icon-tile', root).forEach((t) => { const ok = !q || t.dataset.q.includes(q); t.style.display = ok ? '' : 'none'; if (ok) n++; });
    const c = $('.tok-count', root);
    if (c) c.textContent = `${n} icon${n === 1 ? '' : 's'}`;
  }
  function checkSymbolsFont() {
    if (!document.fonts || !document.fonts.load) return;
    document.fonts.load('24px "Material Symbols Outlined"', 'search').then((f) => {
      document.body.classList.toggle('no-symbols', !f || !f.length);
    }).catch(() => document.body.classList.add('no-symbols'));
  }

  /* ------------------------------------------------------------------ misc UI */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 1600);
  }
  async function copyText(text, msg = 'Copied') {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e2) { toast("Couldn't copy"); }
      ta.remove();
    }
  }
  function goAnchor(id, copyLink) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#/${parseHash().path}?s=${encodeURIComponent(id)}`);
    if (copyLink) copyText(location.href, 'Link copied');
  }
  const typing = (e) => /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable;

  function bind() {
    document.addEventListener('click', (e) => {
      const t = e.target;
      const overlay = $('#search-overlay');
      if (t === overlay) { closeSearch(); return; }
      if (t.closest('.result')) { closeSearch(); return; }
      const cp = t.closest('[data-copy]');
      if (cp) { e.preventDefault(); copyText(cp.getAttribute('data-copy'), `Copied “${cp.getAttribute('data-copy')}”`); return; }
      const an = t.closest('[data-anchor]');
      if (an) { e.preventDefault(); goAnchor(an.getAttribute('data-anchor'), an.classList.contains('h-link')); return; }
      const act = t.closest('[data-act]');
      if (act) {
        const ex = act.closest('.example');
        if (act.dataset.act === 'code') {
          const open = ex.classList.toggle('is-open');
          $('span', act).textContent = open ? 'Hide code' : 'Show code';
        } else if (act.dataset.act === 'copy') copyText($('.example__code', ex).textContent, 'Code copied');
        return;
      }
      const head = t.closest('.nav-sec__head');
      if (head) {
        const sec = head.parentElement;
        const open = sec.classList.toggle('is-open');
        head.setAttribute('aria-expanded', String(open));
        if (open) S.open.add(sec.dataset.sec); else S.open.delete(sec.dataset.sec);
        return;
      }
      const chip = t.closest('.tok-chips .ds-chip');
      if (chip) { $$('.tok-chips .ds-chip').forEach((c) => c.classList.toggle('is-active', c === chip)); filterTokens(); return; }
      const th = t.closest('#theme-switch button');
      if (th) { applyTheme(th.dataset.mode); return; }
      if (t.closest('#menu-btn')) {
        if (matchMedia('(max-width: 860px)').matches) document.body.classList.toggle('nav-open');
        else document.body.classList.toggle('nav-hidden');
        return;
      }
      if (t.closest('#search-btn')) { openSearch(); return; }
      if (t.closest('#sidebar .nav-item') && matchMedia('(max-width: 860px)').matches) document.body.classList.remove('nav-open');
    });
    document.addEventListener('keydown', (e) => {
      const open = $('#search-overlay').classList.contains('is-open');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (open) closeSearch(); else openSearch(); return; }
      if (open) {
        if (e.key === 'Escape') { closeSearch(); return; }
        if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); return; }
        if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); return; }
        if (e.key === 'Enter') { const a = $$('#search-results .result')[S.sel]; if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); closeSearch(); } }
        return;
      }
      if (e.key === '/' && !typing(e)) { e.preventDefault(); openSearch(); }
    });
    document.addEventListener('input', (e) => {
      if (e.target.id === 'search-input') runSearch();
      else if (e.target.closest('.icon-search')) filterIcons();
      else if (e.target.closest('.tok-search')) filterTokens();
    });
    window.addEventListener('hashchange', render);
    if (window.matchMedia) {
      const mq = matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => { if (themePref() === 'system') applyTheme('system'); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ------------------------------------------------------------------ render */
  function afterRender(anchor) {
    const main = $('#main');
    hydrateIcons(main);
    buildToc();
    filterTokens();
    if ($('.icon-grid', main)) { filterIcons(); checkSymbolsFont(); }
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) { setTimeout(() => el.scrollIntoView({ block: 'start' }), 40); return; }
    }
    window.scrollTo(0, 0);
  }
  async function render() {
    const id = ++S.renderId;
    const { path, anchor } = parseHash();
    let html, sec = null, sel = path, title = 'Not found';
    try {
      const cm = path.match(/^components\/([^/]+)(?:\/([^/]+))?$/);
      const comp = cm && findComp(cm[1]);
      if (comp) {
        sec = 'components'; sel = `components/${comp.slug}`; title = comp.name;
        html = await compPage(comp, cm[2] || 'examples');
      } else {
        const pg = findPage(path);
        if (pg) {
          sec = pg.section; title = pg.label === 'Overview' ? sectionLabel(pg.section) : pg.label;
          html = await docPage(pg);
        } else {
          // The path comes from the URL, so it is escaped and never parsed as Markdown.
          html = shell({ head: pageHead({ title: 'Page not found' }), body: `<p>There's no page at “${esc(path)}”.</p><p><a href="#/get-started">Go to Get started</a></p>` });
        }
      }
    } catch (err) {
      console.error(err);
      html = shell({ head: pageHead({ title: "Couldn't load this page" }), body: `<p>${esc(err.message)}</p>` });
    }
    if (id !== S.renderId) return;
    // innerHTML is deliberate: pages are rendered from Markdown and JSON in this repository (trusted,
    // reviewed in Git). Anything a visitor controls (URL hash, search text) is escaped with esc().
    $('#main').innerHTML = html;
    renderNav(sec, sel);
    document.title = `${title} · ${S.site.name} ${S.site.title}`;
    afterRender(anchor);
  }

  async function boot() {
    bind();
    applyTheme(themePref());
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
      const k = $('#search-btn kbd');
      if (k) k.textContent = '⌘K';
    }
    try {
      const files = ['site.json', 'components.json', 'tokens/colour.json', 'tokens/spacing.json', 'tokens/type.json', 'tokens/radius.json', 'tokens/elevation.json', 'tokens/icons.json'];
      const [site, comps, colour, spacing, type, radius, elevation, icons] = await Promise.all(files.map((f) => load(`content/${f}`, 'json')));
      S.site = site; S.comps = comps;
      S.tok = { colour, spacing, type, radius, elevation, icons };
      S.tmap = new Map(colour.groups.flatMap((g) => g.tokens.map((t) => [t.name, t])));
      buildTokenCSS();
      buildIndex();
      document.documentElement.classList.remove('loading');
      await render();
    } catch (err) {
      console.error(err);
      document.documentElement.classList.remove('loading');
      $('#main').innerHTML = `<div class="page page--wide"><article class="doc"><h1>Couldn't load the content</h1><p>${esc(err.message)}</p>`
        + '<p>Open the site through a web server, not straight from the disk: run <code>python3 -m http.server</code> in the repository folder and open <code>http://localhost:8000</code>, or use the GitHub Pages address.</p></article></div>';
    }
  }
  boot();
})();
