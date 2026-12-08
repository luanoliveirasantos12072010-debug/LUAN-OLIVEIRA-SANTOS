/* Novark Tracking: pixel + propagacao de UTMs. O servidor injeta a configuracao abaixo. */
(function (CFG) {
  'use strict';
  if (!CFG || window.__nvkLoaded) return;
  window.__nvkLoaded = true;

  // Carregado pelo próprio site (dominio.com/n/p/<id>.js): os eventos vão para o mesmo
  // endereço, e o servidor grava os cookies como primeira parte. Carregado direto do
  // Tracking, segue como sempre.
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var BASE = SRC.replace(/\/p\/[0-9a-f]{24}\.js(\?.*)?$/, '');
  var NO_SITE = BASE !== SRC && BASE.indexOf(location.origin + '/') === 0;
  var EVENTOS = NO_SITE ? BASE + '/e' : CFG.endpoint + '/tracking/v1/events';

  var PARAMS = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'src', 'sck'];
  var CLICK_IDS = ['fbclid', 'gclid', 'ttclid'];
  var STORE = 'nvk_lead';
  var DAY = 864e5;
  var CHECKOUT_WORDS = ['checkout', 'pay.', 'pagamento', 'payment', 'carrinho', 'cart', 'comprar', 'finalizar', 'pedido', 'order'];
  var BUY_WORDS = ['comprar', 'compre', 'quero', 'garantir', 'finalizar', 'pagar', 'assinar', 'adquirir', 'buy', 'checkout'];
  var CART_WORDS = ['adicionar ao carrinho', 'add to cart', 'colocar no carrinho', 'adicionar a sacola'];

  function read() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function write(v) { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) {} }
  function cookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(name, value) {
    document.cookie = name + '=' + encodeURIComponent(value) + '; path=/; max-age=' + 90 * 86400 + '; SameSite=Lax';
  }
  function hex(n) {
    var a = new Uint8Array(n), s = '';
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < n; i++) s += ('0' + a[i].toString(16)).slice(-2);
    return s;
  }

  // ---- lead: quem e o visitante e de onde veio ----
  var lead = read();
  var qs = new URLSearchParams(location.search);
  // O localStorage some em 7 dias no Safari; o cookie nvk_lead, gravado pelo servidor, fica.
  if (!/^[0-9a-f]{24}$/.test(lead.id || '') && /^[0-9a-f]{24}$/.test(cookie('nvk_lead'))) lead.id = cookie('nvk_lead');
  if (!/^[0-9a-f]{24}$/.test(lead.id || '')) lead.id = hex(12);
  var hasNewUtm = PARAMS.some(function (k) { return qs.get(k); });
  if (hasNewUtm || !lead.at || Date.now() - lead.at > 30 * DAY) {
    // Clique novo substitui a origem anterior (ultimo clique).
    if (hasNewUtm) PARAMS.forEach(function (k) { lead[k] = qs.get(k) || ''; });
    lead.at = Date.now();
  }
  CLICK_IDS.forEach(function (k) { if (qs.get(k)) lead[k] = qs.get(k); });
  lead.fbc = cookie('_fbc') || (qs.get('fbclid') ? 'fb.1.' + Date.now() + '.' + qs.get('fbclid') : lead.fbc || '');
  lead.fbp = cookie('_fbp') || lead.fbp || 'fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 1e10);
  if (lead.fbc && !cookie('_fbc')) setCookie('_fbc', lead.fbc);
  if (!cookie('_fbp')) setCookie('_fbp', lead.fbp);
  write(lead);

  // ---- propagacao das UTMs para os links da pagina ----
  var UTMS = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term'];
  function decorate(href) {
    var url;
    try { url = new URL(href, location.href); } catch (e) { return href; }
    if (!/^https?:$/.test(url.protocol)) return href;
    var changed = false;
    // Como a UTMify: todo link de saida leva as cinco UTMs, com "organic" quando o visitante nao veio de anuncio.
    UTMS.forEach(function (k) {
      if (url.searchParams.has(k)) return;
      url.searchParams.set(k, lead[k] || (k === 'utm_source' ? 'organic' : ''));
      changed = true;
    });
    if (lead.src && !url.searchParams.has('src')) { url.searchParams.set('src', lead.src); changed = true; }
    // O id do lead vai no sck, para casar a venda com o visitante. Se a pagina ja usa sck, vai no src.
    var tag = 'nvk_' + lead.id;
    if (!url.searchParams.has('sck')) { url.searchParams.set('sck', lead.sck || tag); changed = true; }
    else if (!url.searchParams.has('src') && (url.searchParams.get('sck') || '').indexOf('nvk_') !== 0) { url.searchParams.set('src', tag); changed = true; }
    return changed ? url.toString() : href;
  }
  function decorateAll(root) {
    var links = (root || document).querySelectorAll ? (root || document).querySelectorAll('a[href]') : [];
    for (var i = 0; i < links.length; i++) {
      var a = links[i], raw = a.getAttribute('href') || '';
      if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:|whatsapp:)/i.test(raw)) continue;
      var next = decorate(a.href);
      if (next !== a.href) a.href = next;
    }
  }
  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    decorateAll(document);
    if (window.MutationObserver) {
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) for (var j = 0; j < list[i].addedNodes.length; j++) {
          var n = list[i].addedNodes[j];
          if (n.nodeType === 1) { if (n.tagName === 'A') decorateAll(n.parentNode); else decorateAll(n); }
        }
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
  });

  window.NovarkTracking = { leadId: lead.id, decorate: decorate, track: function () {} };
  if (!CFG.pixelId) return; // modo so UTMs

  // ---- pixel da Meta no navegador (o servidor manda o mesmo evento pela API de Conversoes) ----
  var metaIds = CFG.metaPixels || [];
  if (metaIds.length) {
    if (!window.fbq) {
      var n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      var s = document.createElement('script');
      s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
      (document.head || document.documentElement).appendChild(s);
    }
    metaIds.forEach(function (id) { window.fbq('init', id, { external_id: lead.id }); });
  }

  var firedOnPage = {};
  function recently(type) {
    var t = (lead.fired || {})[type];
    return t && Date.now() - t < 30 * 60000;
  }
  function track(type) {
    var once = type === 'PageView' || type === 'ViewContent';
    if (once && firedOnPage[type]) return;
    if (!once && recently(type)) return;
    firedOnPage[type] = true;
    if (!once) { lead.fired = lead.fired || {}; lead.fired[type] = Date.now(); write(lead); }
    var eventId = hex(12);
    if (metaIds.length) metaIds.forEach(function (id) { window.fbq('trackSingle', id, type, type === 'PageView' ? {} : { content_type: 'product' }, { eventID: eventId }); });
    var body = JSON.stringify({
      pixelId: CFG.pixelId, type: type, eventId: eventId,
      lead: {
        id: lead.id, fbc: lead.fbc, fbp: lead.fbp, fbclid: lead.fbclid, gclid: lead.gclid, ttclid: lead.ttclid,
        email: lead.email, phone: lead.phone, name: lead.name, userAgent: navigator.userAgent,
        utm_source: lead.utm_source, utm_campaign: lead.utm_campaign, utm_medium: lead.utm_medium, utm_content: lead.utm_content, utm_term: lead.utm_term
      },
      event: { sourceUrl: location.origin + location.pathname, pageTitle: document.title }
    });
    var url = EVENTOS;
    // text/plain evita o preflight de CORS; o servidor le como JSON do mesmo jeito.
    // No próprio site vai com cookie (same-origin) para o servidor poder gravar os dele.
    try {
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: true, credentials: NO_SITE ? 'same-origin' : 'omit' }).catch(function () {});
    } catch (e) {
      if (navigator.sendBeacon) navigator.sendBeacon(url, body);
    }
  }
  window.NovarkTracking.track = track;

  var rules = CFG.rules || {};
  function textOf(el) { return ((el.innerText || el.value || el.getAttribute('aria-label') || '') + '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function hasAny(text, words) { for (var i = 0; i < words.length; i++) if (words[i] && text.indexOf(String(words[i]).toLowerCase()) >= 0) return true; return false; }
  function classesUp(el) { var s = ''; for (var i = 0; el && i < 4; i++, el = el.parentElement) s += ' ' + (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || ''); return s.toLowerCase(); }
  function isCheckoutClick(el) {
    var href = (el.href || el.getAttribute('data-href') || '').toLowerCase();
    var values = rules.icValues || [];
    var custom = rules.icMode === 'css' ? hasAny(classesUp(el), values) : rules.icMode === 'text' ? hasAny(textOf(el), values) : rules.icMode === 'url' ? hasAny(href, values) : false;
    if (custom) return true;
    if (rules.icMode !== 'auto' && rules.icKeywords === false) return false;
    var outbound = false;
    try { outbound = href && new URL(href).hostname !== location.hostname; } catch (e) {}
    return hasAny(href, CHECKOUT_WORDS) || (outbound && hasAny(textOf(el), BUY_WORDS));
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a, button, [role="button"], input[type="submit"]') : null;
    if (!el) return;
    if (el.tagName === 'A' && el.href) { var next = decorate(el.href); if (next !== el.href) el.href = next; }
    if (rules.ic && isCheckoutClick(el)) track('InitiateCheckout');
    else if (rules.addToCart && hasAny(textOf(el), CART_WORDS)) track('AddToCart');
  }, true);

  // Dados digitados em formularios enriquecem o lead (melhora o casamento na API de Conversoes).
  function absorb(input) {
    var v = (input.value || '').trim(), hint = ((input.type || '') + ' ' + (input.name || '') + ' ' + (input.id || '') + ' ' + (input.autocomplete || '')).toLowerCase();
    if (!v) return;
    if (/@/.test(v) && /\S+@\S+\.\S+/.test(v)) lead.email = v.toLowerCase();
    else if (/tel|phone|fone|celular|whats/.test(hint) && v.replace(/\D/g, '').length >= 10) lead.phone = v.replace(/\D/g, '');
    else if (/name|nome/.test(hint) && !/user|login/.test(hint)) lead.name = v;
    write(lead);
  }
  document.addEventListener('change', function (ev) { if (ev.target && ev.target.tagName === 'INPUT') absorb(ev.target); }, true);
  document.addEventListener('submit', function (ev) {
    var inputs = ev.target.querySelectorAll ? ev.target.querySelectorAll('input') : [];
    for (var i = 0; i < inputs.length; i++) absorb(inputs[i]);
    if (rules.lead && (lead.email || lead.phone)) track('Lead');
  }, true);

  track('PageView');
  setTimeout(function () { track('ViewContent'); }, 8000);
  window.addEventListener('scroll', function () { if (window.scrollY > 100) track('ViewContent'); }, { passive: true });
})({"pixelId":"dd07d6823ed13aa4d92ae62f","endpoint":"https://tracking.novarkbr.com","metaPixels":["2037928913363500"],"rules":{"lead":false,"addToCart":false,"ic":true,"icMode":"css","icValues":["cta-checkout"],"icKeywords":true,"product":"","purchaseOn":"paid","purchaseValue":"total","ip":"ipv6_or_ipv4"}});
