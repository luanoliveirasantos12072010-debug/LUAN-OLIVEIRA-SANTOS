/* Site Top — gerador de sites por modelos profissionais.
   Usado quando não há chave do Gemini (ou quando a cota acaba). */
(function () {
  const COLORS = {
    verde: '#2f7d5b', azul: '#1f5fbf', 'azul marinho': '#14305e', marinho: '#14305e', roxo: '#5b3fa8',
    lilás: '#8a64c4', lilas: '#8a64c4', rosa: '#c2507e', vermelho: '#b8323a', laranja: '#d9731f',
    amarelo: '#c99a12', dourado: '#a8842c', preto: '#1c1f26', cinza: '#4a5568', bege: '#a08566',
    terracota: '#b5583a', vinho: '#7a1f35', turquesa: '#139c95', 'verde água': '#2a9d8f', marrom: '#7a5236'
  };

  const NICHES = [
    {
      key: 'psicologia', re: /psic[oó]log|terap|psican|sa[uú]de mental|ansiedade/i, label: 'Psicologia',
      name: 'Dra. Ana Ribeiro', reg: 'CRP 06/154321', color: '#3c7a6e', unit: 'sessão',
      fonts: ['Fraunces', 'Nunito Sans'],
      hero: 'Um espaço seguro para você cuidar da sua mente',
      sub: 'Psicoterapia presencial e online com escuta acolhedora, ética e baseada em evidências.',
      about: 'Sou psicóloga clínica há mais de 10 anos, com especialização em Terapia Cognitivo-Comportamental. Acredito que cada pessoa carrega uma história única e que o processo terapêutico é construído a dois, no seu tempo.',
      services: [['Terapia individual', 'Sessões de 50 minutos para trabalhar ansiedade, autoestima, luto e relações.'], ['Atendimento online', 'A mesma qualidade do consultório, por videochamada segura, de onde você estiver.'], ['Terapia de casal', 'Mediação de conflitos e fortalecimento da comunicação entre o casal.'], ['Adolescentes', 'Acolhimento para jovens a partir de 13 anos, com orientação aos pais.'], ['Orientação profissional', 'Apoio na escolha ou transição de carreira com instrumentos validados.'], ['Avaliação psicológica', 'Processos de avaliação com laudo e devolutiva detalhada.']]
    },
    {
      key: 'odonto', re: /dent|odonto|sorriso|ortodon/i, label: 'Odontologia',
      name: 'Clínica Sorriso Pleno', reg: 'CRO-SP 12345', color: '#1f7fb8', unit: 'avaliação',
      fonts: ['Lexend', 'Source Sans 3'],
      hero: 'O sorriso que você merece, com tecnologia e cuidado',
      sub: 'Odontologia completa para toda a família, com equipe especializada e atendimento sem pressa.',
      about: 'Somos uma clínica odontológica com estrutura moderna, esterilização rigorosa e uma equipe de especialistas que planeja cada tratamento junto com você, do diagnóstico ao resultado final.',
      services: [['Implantes dentários', 'Reabilitação com implantes de titânio e planejamento digital.'], ['Clareamento', 'Clareamento a laser e caseiro supervisionado, com resultados naturais.'], ['Ortodontia', 'Aparelhos fixos, autoligados e alinhadores transparentes.'], ['Lentes de contato dental', 'Facetas ultrafinas para um sorriso harmônico.'], ['Limpeza e prevenção', 'Profilaxia, aplicação de flúor e check-up completo.'], ['Odontopediatria', 'Atendimento lúdico e cuidadoso para os pequenos.']]
    },
    {
      key: 'fisio', re: /fisio|pilates|reabilita|rpg/i, label: 'Fisioterapia',
      name: 'Movimento Fisioterapia', reg: 'CREFITO-3 123456-F', color: '#0f8f8a', unit: 'avaliação',
      fonts: ['Lexend', 'Source Sans 3'],
      hero: 'Volte a se movimentar sem dor',
      sub: 'Fisioterapia ortopédica, pilates clínico e reabilitação com acompanhamento individual.',
      about: 'Nossa equipe une ciência e atenção individual para tratar a causa da dor, não apenas o sintoma. Cada plano é montado a partir de uma avaliação completa e revisado a cada etapa.',
      services: [['Fisioterapia ortopédica', 'Tratamento de lesões musculares, articulares e pós-operatório.'], ['Pilates clínico', 'Fortalecimento e postura com turmas reduzidas.'], ['RPG', 'Reeducação postural global para dores crônicas.'], ['Fisioterapia esportiva', 'Prevenção e retorno seguro ao esporte.'], ['Atendimento domiciliar', 'Sessões na sua casa com equipamentos portáteis.'], ['Liberação miofascial', 'Técnicas manuais para alívio de tensões.']]
    },
    {
      key: 'nutri', re: /nutri|diet|emagrec|aliment/i, label: 'Nutrição',
      name: 'Nutri Ana Ribeiro', reg: 'CRN-3 54321', color: '#4f8f36', unit: 'consulta',
      fonts: ['Fraunces', 'Nunito Sans'],
      hero: 'Alimentação leve, resultado de verdade',
      sub: 'Planos alimentares personalizados, sem dietas da moda e sem cortar o que você ama.',
      about: 'Sou nutricionista clínica e esportiva. Meu trabalho é construir com você uma rotina alimentar possível, que caiba na sua agenda, no seu bolso e no seu paladar.',
      services: [['Emagrecimento', 'Perda de peso sustentável com reeducação alimentar.'], ['Nutrição esportiva', 'Estratégias para performance e ganho de massa.'], ['Consulta online', 'Atendimento por vídeo com plano entregue no app.'], ['Gestantes', 'Acompanhamento na gestação e amamentação.'], ['Nutrição infantil', 'Introdução alimentar e seletividade.'], ['Bioimpedância', 'Avaliação de composição corporal a cada retorno.']]
    },
    {
      key: 'clinica', weak: true, re: /cl[ií]nica|m[eé]dic|sa[uú]de|consult[oó]rio|cardio|dermato|pediatr|ginec/i, label: 'Clínica médica',
      name: 'Clínica Vida Plena', reg: 'CRM-SP 123456', color: '#2563a8', unit: 'consulta',
      fonts: ['Lexend', 'Source Sans 3'],
      hero: 'Cuidado médico completo, perto de você',
      sub: 'Consultas e exames em várias especialidades, com agendamento rápido e equipe atenciosa.',
      about: 'A clínica reúne médicos experientes em um ambiente acolhedor e moderno. Nosso compromisso é oferecer diagnóstico preciso, atendimento humanizado e acompanhamento contínuo.',
      services: [['Clínica geral', 'Check-up, prevenção e acompanhamento de doenças crônicas.'], ['Cardiologia', 'Consultas, eletrocardiograma e avaliação de risco.'], ['Dermatologia', 'Saúde da pele, cabelos e unhas.'], ['Ginecologia', 'Saúde da mulher em todas as fases.'], ['Pediatria', 'Acompanhamento do desenvolvimento infantil.'], ['Exames laboratoriais', 'Coleta no local com resultados online.']]
    },
    {
      key: 'engenharia', re: /engenh|constru|obra|arquitet|estrutur|reforma/i, label: 'Engenharia',
      name: 'Ribeiro Engenharia', reg: 'CREA-SP 5060123456', color: '#d9731f', unit: 'orçamento',
      fonts: ['Archivo', 'IBM Plex Sans'], dark: true,
      hero: 'Projetos sólidos, obras entregues no prazo',
      sub: 'Engenharia civil completa: projeto, laudo, regularização e gestão de obra com responsabilidade técnica.',
      about: 'Somos uma empresa de engenharia com mais de 200 obras entregues. Trabalhamos com cronograma claro, orçamento detalhado e acompanhamento semanal, para que você saiba exatamente em que pé está sua obra.',
      services: [['Projetos estruturais', 'Cálculo estrutural em concreto, aço e madeira com ART.'], ['Laudos técnicos', 'Vistorias, laudos de patologia e de reforma (NBR 16280).'], ['Gestão de obras', 'Planejamento, compras e fiscalização do início ao fim.'], ['Regularização', 'Habite-se, AVCB e aprovação na prefeitura.'], ['Reformas', 'Reformas residenciais e comerciais com equipe própria.'], ['Consultoria', 'Análise de viabilidade e compatibilização de projetos.']]
    },
    {
      key: 'advocacia', re: /advog|jur[ií]d|direito|advocacia/i, label: 'Advocacia',
      name: 'Ribeiro Advocacia', reg: 'OAB/SP 123.456', color: '#a8842c', unit: 'consulta',
      fonts: ['Cormorant Garamond', 'Lato'], dark: true,
      hero: 'Defesa técnica e atendimento próximo',
      sub: 'Assessoria jurídica estratégica para pessoas e empresas, com clareza em cada etapa do processo.',
      about: 'Nosso escritório atua com ética, transparência e dedicação. Explicamos cada passo em linguagem simples e mantemos você informado sobre o andamento do seu caso.',
      services: [['Direito de família', 'Divórcio, guarda, pensão e inventário.'], ['Direito trabalhista', 'Defesa de empregados e empresas.'], ['Direito previdenciário', 'Aposentadorias, revisões e BPC/LOAS.'], ['Direito do consumidor', 'Cobranças indevidas e indenizações.'], ['Direito empresarial', 'Contratos, societário e recuperação de crédito.'], ['Direito imobiliário', 'Compra e venda, usucapião e locação.']]
    },
    {
      key: 'estetica', re: /est[eé]tic|beleza|sal[aã]o|spa|sobrancelh|cabel/i, label: 'Estética',
      name: 'Studio Bella Ribeiro', reg: 'Esteticista certificada', color: '#b0577a', unit: 'avaliação',
      fonts: ['Playfair Display', 'Mulish'],
      hero: 'Realce a sua beleza natural',
      sub: 'Tratamentos faciais e corporais com protocolos personalizados e produtos de alta performance.',
      about: 'Um espaço pensado para o seu bem-estar, com profissionais certificadas e atendimento exclusivo. Cada protocolo começa com uma avaliação para entender a sua pele e os seus objetivos.',
      services: [['Limpeza de pele', 'Limpeza profunda com extração e hidratação.'], ['Harmonização facial', 'Procedimentos minimamente invasivos e naturais.'], ['Drenagem linfática', 'Redução de inchaço e bem-estar.'], ['Design de sobrancelhas', 'Design personalizado com henna ou tintura.'], ['Peeling', 'Renovação celular para manchas e textura.'], ['Massagem relaxante', 'Alívio de tensões com óleos essenciais.']]
    },
    {
      key: 'contabil', re: /cont[aá]b|contador|fiscal|imposto/i, label: 'Contabilidade',
      name: 'Ribeiro Contabilidade', reg: 'CRC-SP 1SP123456', color: '#1d5c96', unit: 'diagnóstico',
      fonts: ['Archivo', 'IBM Plex Sans'],
      hero: 'Contabilidade que ajuda sua empresa a crescer',
      sub: 'Abertura de empresa, impostos e folha de pagamento com atendimento consultivo e digital.',
      about: 'Mais do que entregar guias, ajudamos você a entender os números do seu negócio. Atendemos MEIs, pequenas e médias empresas com processos 100% digitais.',
      services: [['Abertura de empresa', 'CNPJ, alvarás e enquadramento tributário.'], ['Contabilidade mensal', 'Escrituração, balanços e obrigações em dia.'], ['Departamento pessoal', 'Folha, férias, rescisões e eSocial.'], ['Planejamento tributário', 'Redução legal da carga de impostos.'], ['Imposto de Renda', 'Declaração de pessoa física com segurança.'], ['MEI', 'Formalização e acompanhamento do MEI.']]
    },
    {
      key: 'geral', weak: true, re: /.*/, label: 'Negócio local',
      name: 'Ribeiro & Associados', reg: '', color: '#2f5bd3', unit: 'orçamento',
      fonts: ['Plus Jakarta Sans', 'DM Sans'],
      hero: 'Soluções profissionais para o que você precisa',
      sub: 'Atendimento personalizado, equipe qualificada e compromisso com resultado.',
      about: 'Somos uma empresa focada em atender bem. Ouvimos cada cliente, apresentamos a melhor solução e acompanhamos de perto até o resultado final.',
      services: [['Atendimento personalizado', 'Cada cliente recebe uma solução feita sob medida.'], ['Equipe especializada', 'Profissionais experientes e em constante atualização.'], ['Orçamento sem compromisso', 'Proposta clara, com prazos e valores definidos.'], ['Suporte próximo', 'Canal direto pelo WhatsApp para tirar dúvidas.'], ['Qualidade garantida', 'Processos revisados e garantia do serviço.'], ['Atendimento online', 'Resolva tudo à distância, com agilidade.']]
    }
  ];

  const ICONS = [
    '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>',
    '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9"/>',
    '<path d="M4 20V10l8-6 8 6v10"/><path d="M9 20v-6h6v6"/>',
    '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M8 6V4h8v2M3 12h18"/>'
  ];

  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(h, w, t) { const a = hexToRgb(h), b = hexToRgb(w); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); }

  function findColor(text) {
    const t = text.toLowerCase();
    const keys = Object.keys(COLORS).sort((a, b) => b.length - a.length);
    let best = null, pos = -1;
    for (const k of keys) {
      const re = new RegExp('(^|[^a-zà-ú])' + k + '([^a-zà-ú]|$)', 'g');
      let m; while ((m = re.exec(t))) { if (m.index > pos) { pos = m.index; best = k; } }
    }
    const hex = text.match(/#[0-9a-f]{6}\b/i);
    if (hex && text.lastIndexOf(hex[0]) > pos) return hex[0];
    return best ? COLORS[best] : null;
  }

  function findName(text) {
    const q = text.match(/["“'']([^"”'']{3,48})["”'']/);
    if (q) return q[1].trim();
    const m = text.match(/(?:chamad[oa]|nome(?:\s+(?:é|e|de|da|do|para|pra))?|para\s+(?:a|o)\s+(?:psic[oó]loga?|dra?\.?|doutora?|cl[ií]nica|nutricionista|engenheir[oa]|advogad[oa]|escrit[oó]rio|empresa|est[uú]dio)?)\s*:?\s+((?:Dra?\.\s*)?[A-ZÀ-Ú][\wÀ-ú'.]+(?:\s+(?:d[aeo]s?|&|e)?\s*[A-ZÀ-Ú][\wÀ-ú'.]+){0,4})/);
    return m ? m[1].trim() : null;
  }

  function findCity(text) {
    const m = text.match(/\b(?:em|cidade de)\s+((?:S[ãa]o|Santa|Santo|Rio|Belo|Porto|Campo|Juiz|Ribeir[ãa]o|Feira|Vit[óo]ria|Foz)?\s?[A-ZÀ-Ú][\wÀ-ú]+(?:\s+(?:d[aeo]s?\s+)?[A-ZÀ-Ú][\wÀ-ú]+)*(?:\s*[-\/]\s*[A-Z]{2})?)/);
    if (!m) return null;
    const c = m[1].trim();
    return /^(Psic|Cl[ií]n|Dra?|Odonto|Engenh|Advoc)/.test(c) ? null : c;
  }

  function findPhone(text) {
    const m = text.match(/\(?\d{2}\)?\s?9?\s?\d{4}[-\s]?\d{4}/);
    return m ? m[0].trim() : null;
  }

  const SECTION_WORDS = {
    depoimentos: /depoiment|avalia[cç][oõ]es/i, faq: /faq|perguntas|d[uú]vidas/i,
    servicos: /servi[cç]os|especialidades|[aá]reas/i, sobre: /sobre|quem somos/i, numeros: /n[uú]meros|estat[ií]sticas/i
  };

  function parse(prompt, prev) {
    const spec = Object.assign({ exclude: [] }, prev || {});
    if (!prev) {
      const n = NICHES.find(x => !x.weak && x.re.test(prompt)) || NICHES.find(x => x.re.test(prompt));
      spec.niche = n.key;
    }
    const name = findName(prompt); if (name) spec.name = name;
    const city = findCity(prompt); if (city) spec.city = city;
    const phone = findPhone(prompt); if (phone) spec.phone = phone;
    const color = findColor(prompt); if (color) spec.color = color;
    const removing = /\b(remov|tir[ae]|exclu|sem\b|apag)/i.test(prompt);
    const adding = /\b(adicion|coloc|inclu|volt|p[oõ]e|ponha)/i.test(prompt);
    for (const [k, re] of Object.entries(SECTION_WORDS)) {
      if (re.test(prompt)) {
        if (removing && !spec.exclude.includes(k)) spec.exclude.push(k);
        else if (adding) spec.exclude = spec.exclude.filter(x => x !== k);
      }
    }
    if (/(fundo|tema|modo|mais|vers[aã]o)\s+(escur|noturn)|dark/i.test(prompt)) spec.dark = true;
    else if (/(fundo|tema|modo|mais|vers[aã]o)\s+(clar|branc)|light/i.test(prompt)) spec.dark = false;
    const t = prompt.match(/t[ií]tulo\s+(?:para|como|por)?\s*:?\s*["“]([^"”]+)["”]/i);
    if (t) spec.hero = t[1];
    return spec;
  }

  function initials(name) {
    return name.replace(/^(Dra?\.|Studio|Clínica|Nutri)\s*/i, '').split(/\s+/).filter(w => w.length > 2 && /^[A-ZÀ-Ú]/.test(w)).slice(0, 2).map(w => w[0]).join('') || name[0];
  }

  function build(spec) {
    const n = NICHES.find(x => x.key === spec.niche) || NICHES[NICHES.length - 1];
    const name = spec.name || n.name;
    const color = spec.color || n.color;
    const dark = spec.dark !== undefined ? spec.dark : !!n.dark;
    const city = spec.city || 'São Paulo - SP';
    const phone = spec.phone || '(11) 98765-4321';
    const wa = '55' + phone.replace(/\D/g, '').replace(/^55/, '');
    const hero = spec.hero || n.hero;
    const ex = spec.exclude || [];
    const [fd, fb] = n.fonts;
    const bg = dark ? '#0f141c' : '#fbfaf8';
    const surface = dark ? '#161d28' : '#ffffff';
    const soft = dark ? mix(color, '#0f141c', 0.82) : mix(color, '#ffffff', 0.9);
    const text = dark ? '#e9edf3' : '#1b2230';
    const muted = dark ? '#9aa6b8' : '#5b6474';
    const line = dark ? '#252f3e' : '#e8e5df';
    const deep = mix(color, '#000000', 0.35);
    const ini = initials(name);
    const unit = n.unit;
    const people = [['Mariana S.', 'Cliente há 2 anos'], ['Carlos E.', 'Cliente desde 2023'], ['Juliana P.', 'Indicada por amiga']];
    const quotes = [
      `Desde a primeira ${unit} me senti acolhida e respeitada. Atendimento pontual, atencioso e muito profissional.`,
      `Explicaram tudo com clareza e cumpriram o que prometeram. Recomendo de olhos fechados.`,
      `Agendei pelo WhatsApp no mesmo dia. Estrutura impecável e um cuidado que faz diferença.`
    ];
    const faq = [
      [`Como faço para agendar uma ${unit}?`, `Basta clicar em qualquer botão de WhatsApp desta página. Respondemos em horário comercial e confirmamos o melhor horário para você.`],
      ['Vocês atendem online?', 'Sim. Oferecemos atendimento online com a mesma qualidade do presencial, por videochamada segura.'],
      ['Quais as formas de pagamento?', 'Pix, cartão de débito e crédito (parcelamento disponível) e transferência. Emitimos recibo ou nota fiscal.'],
      ['Onde vocês ficam?', `Estamos em ${city}, com fácil acesso e estacionamento próximo. O endereço completo é enviado na confirmação.`]
    ];
    const sec = k => !ex.includes(k);
    const svc = n.services.map((s, i) => `<article class="svc"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[i % ICONS.length]}</svg></span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join('');
    const desc = `${name} em ${city}. ${n.sub}`;
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} | ${esc(n.label)} em ${esc(city)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(name)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(fd)}:wght@500;600;700&family=${encodeURIComponent(fb)}:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--p:${color};--deep:${deep};--soft:${soft};--bg:${bg};--sf:${surface};--tx:${text};--mu:${muted};--ln:${line};--fd:'${fd}',Georgia,serif;--fb:'${fb}',system-ui,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--fb);background:var(--bg);color:var(--tx);line-height:1.65;font-size:17px}
a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:0 24px}
header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--ln)}
.nav{display:flex;align-items:center;justify-content:space-between;height:72px;gap:16px}
.brand{display:flex;align-items:center;gap:12px;font-family:var(--fd);font-weight:700;font-size:1.2rem}
.mono{width:40px;height:40px;border-radius:12px;background:var(--p);color:#fff;display:grid;place-items:center;font-size:.95rem;letter-spacing:.04em}
.links{display:flex;gap:28px;font-size:.95rem;color:var(--mu)}
.links a:hover{color:var(--p)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--p);color:#fff;padding:13px 24px;border-radius:999px;font-weight:700;font-size:.95rem;transition:transform .2s,box-shadow .2s;box-shadow:0 8px 24px -10px var(--p)}
.btn:hover{transform:translateY(-2px)}
.btn.ghost{background:transparent;color:var(--tx);border:1.5px solid var(--ln);box-shadow:none}
#m{display:none}.burger{display:none;cursor:pointer;font-size:1.6rem}
.hero{padding:88px 0 72px;background:radial-gradient(1000px 500px at 85% 0%,var(--soft),transparent 70%)}
.hero .wrap{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center}
.tag{display:inline-block;font-size:.78rem;letter-spacing:.12em;text-transform:uppercase;color:var(--p);font-weight:700;margin-bottom:18px}
h1{font-family:var(--fd);font-size:clamp(2.3rem,5vw,3.7rem);line-height:1.08;letter-spacing:-.02em;text-wrap:balance}
.hero p.lead{font-size:1.15rem;color:var(--mu);margin:22px 0 34px;max-width:34em}
.cta{display:flex;gap:14px;flex-wrap:wrap}
.trust{display:flex;gap:28px;margin-top:40px;flex-wrap:wrap}
.trust b{display:block;font-family:var(--fd);font-size:1.7rem;color:var(--tx)}
.trust span{font-size:.85rem;color:var(--mu)}
.art{position:relative;aspect-ratio:4/5;max-width:100%;border-radius:32px;background:linear-gradient(160deg,var(--p),var(--deep));overflow:hidden;box-shadow:0 40px 80px -40px var(--deep)}
.art .ring{position:absolute;border-radius:50%;border:1.5px solid rgba(255,255,255,.22)}
.art .big{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--fd);font-size:9rem;color:rgba(255,255,255,.92);letter-spacing:-.04em}
.art .card{position:absolute;left:22px;right:22px;bottom:22px;background:var(--sf);color:var(--tx);border-radius:20px;padding:18px 20px;display:flex;gap:14px;align-items:center;box-shadow:0 20px 40px -20px rgba(0,0,0,.5)}
.dot{width:44px;height:44px;border-radius:50%;background:var(--soft);color:var(--p);display:grid;place-items:center;flex:none}
.card small{color:var(--mu);display:block;font-size:.8rem}
section{padding:96px 0}
.head{max-width:640px;margin-bottom:52px}
h2{font-family:var(--fd);font-size:clamp(1.9rem,3.6vw,2.7rem);line-height:1.15;letter-spacing:-.015em;text-wrap:balance}
.head p{color:var(--mu);margin-top:14px}
.about .wrap{display:grid;grid-template-columns:.9fr 1.1fr;gap:64px;align-items:center}
.photo{aspect-ratio:1;max-width:100%;border-radius:28px;background:var(--soft);display:grid;place-items:center;position:relative}
.photo .mono{width:120px;height:120px;border-radius:36px;font-size:2.6rem;font-family:var(--fd)}
.photo .badge{position:absolute;bottom:20px;left:20px;background:var(--sf);border:1px solid var(--ln);border-radius:14px;padding:10px 16px;font-size:.85rem;font-weight:700}
.about p{color:var(--mu);margin-top:18px}
.checks{list-style:none;margin-top:26px;display:grid;gap:12px}
.checks li{display:flex;gap:12px;align-items:flex-start}
.checks li::before{content:"";flex:none;width:22px;height:22px;border-radius:50%;background:var(--soft) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23${color.slice(1)}' stroke-width='3'%3E%3Cpath d='M6 12l4 4 8-8'/%3E%3C/svg%3E") center/14px no-repeat;margin-top:3px}
.services{background:var(--sf);border-block:1px solid var(--ln)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.svc{padding:30px;border:1px solid var(--ln);border-radius:22px;background:var(--bg);transition:transform .25s,border-color .25s}
.svc:hover{transform:translateY(-4px);border-color:var(--p)}
.ic{width:50px;height:50px;border-radius:14px;background:var(--soft);color:var(--p);display:grid;place-items:center;margin-bottom:20px}
.ic svg{width:24px;height:24px}
.svc h3{font-family:var(--fd);font-size:1.2rem;margin-bottom:8px}
.svc p{color:var(--mu);font-size:.95rem}
.band{background:var(--deep);color:#fff;padding:64px 0}
.band .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center}
.band b{font-family:var(--fd);font-size:2.6rem;display:block}
.band span{opacity:.75;font-size:.9rem}
.quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
blockquote{background:var(--sf);border:1px solid var(--ln);border-radius:22px;padding:30px;display:flex;flex-direction:column;gap:20px}
.stars{color:#f0b429;letter-spacing:3px}
blockquote p{flex:1}
blockquote footer{display:flex;gap:12px;align-items:center;font-size:.9rem}
blockquote footer small{display:block;color:var(--mu)}
.faq{max-width:780px}
details{border-bottom:1px solid var(--ln);padding:22px 0}
summary{cursor:pointer;font-weight:700;font-size:1.05rem;list-style:none;display:flex;justify-content:space-between;gap:16px}
summary::after{content:"+";color:var(--p);font-size:1.4rem;line-height:1}
details[open] summary::after{content:"–"}
details p{color:var(--mu);margin-top:12px}
.contact{background:linear-gradient(135deg,var(--p),var(--deep));color:#fff;border-radius:32px;padding:64px;display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center}
.contact h2{color:#fff}.contact p{opacity:.85;margin-top:14px}
.contact .btn{background:#fff;color:var(--deep)}
.info{display:grid;gap:14px;font-size:.98rem}
.info div{background:rgba(255,255,255,.1);border-radius:16px;padding:14px 18px}
.info small{display:block;opacity:.7;font-size:.78rem;text-transform:uppercase;letter-spacing:.08em}
.foot{padding:40px 0;border-top:1px solid var(--ln);color:var(--mu);font-size:.88rem}
.foot .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.wa{position:fixed;right:22px;bottom:22px;width:60px;height:60px;border-radius:50%;background:#25d366;display:grid;place-items:center;box-shadow:0 12px 30px -8px rgba(37,211,102,.6);z-index:30}
.wa svg{width:30px;height:30px;fill:#fff}
@media(max-width:900px){
 .links{display:none;position:absolute;top:72px;left:0;right:0;flex-direction:column;background:var(--bg);padding:20px 24px;border-bottom:1px solid var(--ln)}
 #m:checked~.links{display:flex}.burger{display:block}.nav>.btn{display:none}
 .hero .wrap,.about .wrap,.contact{grid-template-columns:1fr}
 .grid,.quotes{grid-template-columns:1fr}
 .band .wrap{grid-template-columns:1fr 1fr}
 .art{aspect-ratio:5/4}.art .big{font-size:6rem}
 section{padding:72px 0}.contact{padding:40px 28px}
}
</style>
</head>
<body>
<header><div class="wrap nav">
<a href="#" class="brand"><span class="mono">${esc(ini)}</span>${esc(name)}</a>
<input type="checkbox" id="m"><label for="m" class="burger" aria-label="Menu">☰</label>
<nav class="links">${sec('sobre') ? '<a href="#sobre">Sobre</a>' : ''}${sec('servicos') ? '<a href="#servicos">Serviços</a>' : ''}${sec('depoimentos') ? '<a href="#depoimentos">Depoimentos</a>' : ''}${sec('faq') ? '<a href="#faq">Dúvidas</a>' : ''}<a href="#contato">Contato</a></nav>
<a class="btn" href="https://wa.me/${wa}" target="_blank" rel="noopener">Agendar ${esc(unit)}</a>
</div></header>

<section class="hero"><div class="wrap">
<div>
<span class="tag">${esc(n.label)} · ${esc(city)}</span>
<h1>${esc(hero)}</h1>
<p class="lead">${esc(n.sub)}</p>
<div class="cta"><a class="btn" href="https://wa.me/${wa}" target="_blank" rel="noopener">Agendar pelo WhatsApp →</a>${sec('servicos') ? '<a class="btn ghost" href="#servicos">Conhecer serviços</a>' : ''}</div>
<div class="trust"><div><b>10+</b><span>anos de experiência</span></div><div><b>1.200+</b><span>clientes atendidos</span></div><div><b>4,9 ★</b><span>avaliação no Google</span></div></div>
</div>
<div class="art" aria-hidden="true">
<div class="ring" style="width:420px;height:420px;top:-120px;right:-140px"></div>
<div class="ring" style="width:260px;height:260px;bottom:60px;left:-90px"></div>
<div class="big">${esc(ini)}</div>
<div class="card"><span class="dot"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/></svg></span><div><strong>Horários esta semana</strong><small>Seg a Sex · 8h às 19h · Sáb até 12h</small></div></div>
</div>
</div></section>

${sec('sobre') ? `<section class="about" id="sobre"><div class="wrap">
<div class="photo"><span class="mono">${esc(ini)}</span>${n.reg ? `<span class="badge">${esc(n.reg)}</span>` : ''}</div>
<div><span class="tag">Sobre</span><h2>Prazer, ${esc(name)}</h2><p>${esc(n.about)}</p>
<ul class="checks"><li>Atendimento humanizado e individual</li><li>Presencial em ${esc(city)} e online</li><li>Horários flexíveis, inclusive aos sábados</li></ul></div>
</div></section>` : ''}

${sec('servicos') ? `<section class="services" id="servicos"><div class="wrap">
<div class="head"><span class="tag">Serviços</span><h2>Como posso ajudar você</h2><p>Cada atendimento começa com uma conversa para entender a sua necessidade e indicar o melhor caminho.</p></div>
<div class="grid">${svc}</div>
</div></section>` : ''}

${sec('numeros') ? `<div class="band"><div class="wrap"><div><b>10+</b><span>anos de atuação</span></div><div><b>1.200+</b><span>clientes atendidos</span></div><div><b>98%</b><span>recomendam</span></div><div><b>24h</b><span>para retorno</span></div></div></div>` : ''}

${sec('depoimentos') ? `<section id="depoimentos"><div class="wrap">
<div class="head"><span class="tag">Depoimentos</span><h2>Quem já foi atendido recomenda</h2></div>
<div class="quotes">${quotes.map((q, i) => `<blockquote><span class="stars">★★★★★</span><p>“${esc(q)}”</p><footer><span class="dot">${people[i][0][0]}</span><div><strong>${people[i][0]}</strong><small>${people[i][1]}</small></div></footer></blockquote>`).join('')}</div>
</div></section>` : ''}

${sec('faq') ? `<section id="faq" style="padding-top:0"><div class="wrap">
<div class="head"><span class="tag">Dúvidas frequentes</span><h2>Perguntas que sempre recebemos</h2></div>
<div class="faq">${faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div>
</div></section>` : ''}

<section id="contato" style="padding-top:0"><div class="wrap"><div class="contact">
<div><h2>Vamos conversar?</h2><p>Envie uma mensagem e agende sua ${esc(unit)}. Respondemos rapidinho.</p><div class="cta" style="margin-top:28px"><a class="btn" href="https://wa.me/${wa}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div></div>
<div class="info"><div><small>WhatsApp</small>${esc(phone)}</div><div><small>Localização</small>${esc(city)}</div><div><small>Horário</small>Seg a Sex, 8h às 19h</div></div>
</div></div></section>

<footer class="foot"><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(name)}${n.reg ? ' · ' + esc(n.reg) : ''}</span><span>${esc(city)}</span></div></footer>
<a class="wa" href="https://wa.me/${wa}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.3-.7-2.8-1.1-4.5-4-4.6-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg></a>
</body>
</html>`;
  }

  window.SiteTopGenerator = {
    niches: NICHES,
    create(prompt) { const spec = parse(prompt); return { spec, html: build(spec), label: (NICHES.find(n => n.key === spec.niche) || {}).label, name: spec.name || NICHES.find(n => n.key === spec.niche).name }; },
    edit(spec, instruction) { const s = parse(instruction, JSON.parse(JSON.stringify(spec))); return { spec: s, html: build(s) }; },
    build
  };
})();
