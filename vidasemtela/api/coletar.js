// Recebe os eventos que a pagina ja envia (entrada, rolagem, roleta, checkout, saida)
// e guarda no banco para a pagina /adm.
const { pipeline, diaSP, horaSP, configurado } = require('./_redis');

const PERMITIDOS = new Set([
  'landing_aberta', 'landing_rolagem', 'landing_clique_compra', 'landing_saida',
  'roleta_abriu', 'roleta_girou', 'roleta_recusou', 'roleta_copiou', 'roleta_fechou',
  'roleta_aceitou_completo', 'roleta_ficou_7',
]);
const ROBO = /bot|crawl|spider|slurp|facebookexternalhit|headless|lighthouse|preview|python|curl|wget/i;
const DIAS = 60 * 24 * 3600;

function lerCorpo(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
  if (typeof req.body === 'string' || Buffer.isBuffer(req.body)) {
    try { return Promise.resolve(JSON.parse(req.body.toString())); } catch (e) { return Promise.resolve(null); }
  }
  return new Promise((ok) => {
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 20000) req.destroy(); });
    req.on('end', () => { try { ok(JSON.parse(d)); } catch (e) { ok(null); } });
    req.on('error', () => ok(null));
    req.on('aborted', () => ok(null));
    setTimeout(() => ok(null), 4000);
  });
}

function hdr(req, k) {
  const v = req.headers[k];
  if (!v) return '';
  try { return decodeURIComponent(String(v)); } catch (e) { return String(v); }
}

function aparelho(ua, celular) {
  if (/iPhone|iPad/i.test(ua)) return 'iPhone';
  if (/Android/i.test(ua)) return 'Android';
  if (/Windows/i.test(ua)) return 'Computador (Windows)';
  if (/Macintosh/i.test(ua)) return 'Computador (Mac)';
  return celular ? 'Celular' : 'Computador';
}

function origem(ua, ref, p) {
  const src = String(p.utm_source || '').toLowerCase();
  const r = String(ref || '').toLowerCase();
  if (/instagram/.test(ua) || /^ig$|instagram/.test(src) || /instagram/.test(r)) return p.utm_source || p.utm_campaign ? 'Instagram (anúncio)' : 'Instagram';
  if (/FBAN|FBAV|FB_IAB/i.test(ua) || /^fb$|facebook|meta/.test(src) || /facebook|fb\.com/.test(r)) return p.utm_source || p.utm_campaign ? 'Facebook (anúncio)' : 'Facebook';
  if (/whatsapp/.test(src) || /whatsapp|wa\.me/.test(r)) return 'WhatsApp';
  if (/tiktok/i.test(ua) || /tiktok/.test(src) || /tiktok/.test(r)) return 'TikTok';
  if (/google/.test(src) || /google\./.test(r)) return 'Google';
  if (/youtube/.test(src) || /youtube|youtu\.be/.test(r)) return 'YouTube';
  if (/vidasemtela|vercel\.app/.test(r)) return 'Direto';
  if (src) return src.slice(0, 40);
  if (r) return r.slice(0, 40);
  return 'Direto (digitou o link ou sem origem)';
}

module.exports = async (req, res) => {
  // Responde rapido: a pagina nao espera por isso
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 204; return res.end(); }
  try {
    if (!configurado()) { res.statusCode = 204; return res.end(); }
    const ua = String(req.headers['user-agent'] || '');
    if (ROBO.test(ua)) { res.statusCode = 204; return res.end(); }
    const b = await lerCorpo(req);
    if (!b || !PERMITIDOS.has(b.event)) { res.statusCode = 204; return res.end(); }
    const v = String(b.distinct_id || '');
    if (!/^[0-9a-f-]{36}$/i.test(v)) { res.statusCode = 204; return res.end(); }
    const p = (b.properties && typeof b.properties === 'object') ? b.properties : {};
    const agora = new Date();
    const d = diaSP(agora);
    const hora = horaSP(agora);
    const pagina = String(p.pagina || '/').slice(0, 80);
    const cmds = [];
    let chave = b.event;
    let detalhe = '';

    if (b.event === 'landing_rolagem') {
      const pc = [25, 50, 75, 100].includes(Number(p.percentual)) ? Number(p.percentual) : 0;
      if (!pc) { res.statusCode = 204; return res.end(); }
      chave = 'rolagem_' + pc; detalhe = pc + '%';
    } else if (b.event === 'landing_clique_compra') {
      const prod = String(p.produto || '').replace(/[^a-z0-9_]/gi, '').slice(0, 30);
      chave = 'checkout';
      detalhe = String(p.texto || '').slice(0, 60) + (prod ? ' [' + prod + ']' : '');
      cmds.push(['SADD', `vs:${d}:checkout_${prod || 'outro'}`, v]);
    } else if (b.event === 'roleta_aceitou_completo' || b.event === 'roleta_ficou_7') {
      cmds.push(['SADD', `vs:${d}:checkout`, v]);
    } else if (b.event === 'landing_saida') {
      const seg = Math.max(0, Math.min(86400, parseInt(p.segundos, 10) || 0));
      const rol = Math.max(0, Math.min(100, parseInt(p.rolagem, 10) || 0));
      detalhe = seg + 's, viu ' + rol + '% da página' + (p.naRoleta ? ', com a roleta aberta' : '');
      if (pagina === '/') cmds.push(['HSET', `vx:${d}`, v, JSON.stringify({ s: seg, r: rol, roleta: !!p.naRoleta })]);
    }
    if (pagina !== '/' && b.event === 'landing_aberta') { chave = 'outra_pagina'; detalhe = pagina; }

    // Na pagina principal conta tudo; nas outras (contato, reembolso...) so a visita e o clique no checkout
    if (pagina === '/' || chave === 'checkout' || chave === 'outra_pagina') cmds.push(['SADD', `vs:${d}:${chave}`, v]);
    cmds.push(['RPUSH', `jr:${d}:${v}`, `${hora}|${b.event}|${detalhe}|${pagina}`]);
    cmds.push(['ZADD', `vz:${d}`, String(agora.getTime()), v]);

    if (b.event === 'landing_aberta') {
      const meta = {
        h: hora,
        cidade: hdr(req, 'x-vercel-ip-city'),
        estado: hdr(req, 'x-vercel-ip-country-region'),
        pais: hdr(req, 'x-vercel-ip-country'),
        aparelho: aparelho(ua, p.celular),
        origem: origem(ua, p.origem, p),
        campanha: String(p.utm_campaign || '').slice(0, 80),
        anuncio: String(p.utm_content || '').slice(0, 80),
      };
      cmds.push(['HSETNX', `vm:${d}`, v, JSON.stringify(meta)]);
      cmds.push(['EXPIRE', `jr:${d}:${v}`, String(DIAS)]);
    }
    await pipeline(cmds);
  } catch (e) {
    // nunca atrapalha a pagina
  }
  res.statusCode = 204;
  res.end();
};
