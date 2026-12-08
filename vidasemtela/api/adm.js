// Dados da pagina /adm. So responde com a senha certa.
const crypto = require('crypto');
const { pipeline, diaSP, configurado } = require('./_redis');

const SENHA = process.env.ADM_SENHA || 'Luan2010';
const ETAPAS = [
  'landing_aberta', 'rolagem_25', 'rolagem_50', 'rolagem_75', 'rolagem_100',
  'roleta_abriu', 'roleta_girou', 'roleta_recusou', 'roleta_copiou', 'roleta_fechou',
  'roleta_aceitou_completo', 'roleta_ficou_7',
  'checkout', 'checkout_fhq88kf9', 'checkout_e82bh0vj', 'checkout_08us599m', 'checkout_7uaxb4u_1434232', 'checkout_bkrwbv3_1434324', 'landing_saida', 'outra_pagina',
];

function senhaOk(s) {
  const a = crypto.createHash('sha256').update(String(s || '')).digest();
  const b = crypto.createHash('sha256').update(SENHA).digest();
  return crypto.timingSafeEqual(a, b);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const body = req.body && typeof req.body === 'object' ? req.body : (() => { try { return JSON.parse(req.body || '{}'); } catch (e) { return {}; } })();
  if (req.method !== 'POST' || !senhaOk(body.senha)) {
    await new Promise((r) => setTimeout(r, 700));
    res.statusCode = 401; return res.end(JSON.stringify({ erro: 'senha' }));
  }
  if (!configurado()) { res.statusCode = 200; return res.end(JSON.stringify({ erro: 'banco' })); }
  try {
    const hoje = diaSP(new Date());
    const dia = /^\d{4}-\d{2}-\d{2}$/.test(body.dia || '') ? body.dia : hoje;
    const limite = Math.min(500, Math.max(20, parseInt(body.limite, 10) || 100));

    // ultimos 7 dias ate o dia escolhido
    const base = new Date(dia + 'T12:00:00-03:00');
    const dias7 = [];
    for (let i = 6; i >= 0; i--) dias7.push(diaSP(new Date(base.getTime() - i * 86400000)));

    const cmds = ETAPAS.map((e) => ['SCARD', `vs:${dia}:${e}`]);
    for (const d of dias7) cmds.push(['SCARD', `vs:${d}:landing_aberta`], ['SCARD', `vs:${d}:checkout`]);
    cmds.push(['HGETALL', `vm:${dia}`], ['HGETALL', `vx:${dia}`], ['ZREVRANGE', `vz:${dia}`, '0', String(limite - 1)]);
    const r = await pipeline(cmds);

    const funil = {};
    ETAPAS.forEach((e, i) => { funil[e] = r[i] || 0; });
    let k = ETAPAS.length;
    const semana = dias7.map((d) => ({ dia: d, visitas: r[k++] || 0, checkout: r[k++] || 0 }));
    const parHash = (arr) => { const o = {}; for (let i = 0; arr && i < arr.length; i += 2) { try { o[arr[i]] = JSON.parse(arr[i + 1]); } catch (e) {} } return o; };
    const meta = parHash(r[k++]);
    const saida = parHash(r[k++]);
    const ids = r[k++] || [];

    const jr = ids.length ? await pipeline(ids.map((id) => ['LRANGE', `jr:${dia}:${id}`, '0', '80'])) : [];
    const visitas = ids.map((id, i) => ({ id: id.slice(0, 8), meta: meta[id] || {}, saida: saida[id] || null, passos: jr[i] || [] }));

    // agrupamentos de todas as visitas do dia
    const conta = (campo) => {
      const o = {};
      for (const m of Object.values(meta)) {
        const kk = campo === 'cidade' ? ([m.cidade, m.estado].filter(Boolean).join(' - ') || 'Não identificada') : (m[campo] || 'Não identificado');
        o[kk] = (o[kk] || 0) + 1;
      }
      return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 30);
    };
    // quem entrou e saiu rapido sem clicar
    let rapidas = 0; let tempoTotal = 0; let comTempo = 0;
    for (const s of Object.values(saida)) { if (s.s < 10) rapidas++; tempoTotal += s.s; comTempo++; }

    res.statusCode = 200;
    res.end(JSON.stringify({
      dia, hoje, funil, semana, visitas, totalVisitantesDia: Object.keys(meta).length,
      origens: conta('origem'), cidades: conta('cidade'), aparelhos: conta('aparelho'), campanhas: conta('campanha'),
      saiuRapido: rapidas, tempoMedio: comTempo ? Math.round(tempoTotal / comTempo) : 0,
    }));
  } catch (e) {
    res.statusCode = 500; res.end(JSON.stringify({ erro: 'falha', detalhe: String(e.message || e) }));
  }
};
