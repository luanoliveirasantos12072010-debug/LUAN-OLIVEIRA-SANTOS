// Acesso ao banco (Upstash Redis, criado pelo painel da Vercel em Storage).
// A Vercel coloca o endereco e a chave nas variaveis de ambiente abaixo.
const URL_DB = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN_DB = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function pipeline(cmds) {
  if (!URL_DB || !TOKEN_DB) throw new Error('banco-nao-configurado');
  if (!cmds.length) return [];
  const r = await fetch(URL_DB.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN_DB, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('banco-erro-' + r.status);
  return (await r.json()).map((x) => x.result);
}

// Data e hora no horario de Brasilia
function diaSP(date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}
function horaSP(date) {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(date);
}

module.exports = { pipeline, diaSP, horaSP, configurado: () => !!(URL_DB && TOKEN_DB) };
