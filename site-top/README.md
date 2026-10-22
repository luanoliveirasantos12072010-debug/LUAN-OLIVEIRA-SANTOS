# Site Top

Plataforma para criar sites profissionais com IA: você descreve o negócio do cliente, a IA gera o site, você ajusta conversando no chat e publica com um link próprio. Os sites saem sem marca d'água.

## Como funciona
- **Sem configuração (modo demonstração):** tudo funciona no navegador. Contas e sites ficam salvos localmente, e os sites são gerados pelos modelos profissionais do Site Top (psicologia, odontologia, clínica, fisioterapia, nutrição, engenharia, advocacia, estética, contabilidade).
- **Com Gemini:** a IA do Google gera sites livres e faz qualquer alteração pedida no chat. A chave é grátis.
- **Com Supabase:** você ganha login Google de verdade, os projetos ficam salvos na nuvem e o link publicado abre para qualquer pessoa.

## 1. Chave grátis do Gemini
1. Acesse https://aistudio.google.com/apikey e clique em **Create API key**.
2. No Site Top, abra **Configurações** e cole a chave. Se preferir que todos usem a sua, coloque em `config.js` no campo `geminiApiKey`.

## 2. Supabase (login Google e banco de dados)
1. Crie um projeto grátis em https://supabase.com.
2. Em **SQL Editor**, cole o conteúdo de `supabase.sql` e clique em **Run**.
3. Em **Project Settings → API**, copie a *Project URL* e a chave *anon public* para `config.js`.
4. Login Google:
   - No Google Cloud Console (https://console.cloud.google.com/apis/credentials), crie um **ID do cliente OAuth** do tipo *Aplicativo da Web*.
   - Em *URIs de redirecionamento autorizados*, cole a URL de callback mostrada no Supabase em **Authentication → Providers → Google** (algo como `https://SEU-PROJETO.supabase.co/auth/v1/callback`).
   - Cole o *Client ID* e o *Client Secret* no Supabase, nessa mesma tela, e ative o Google.
5. Em **Authentication → URL Configuration**, coloque o endereço onde o Site Top vai ficar hospedado em *Site URL* e em *Redirect URLs*.

## 3. Hospedagem
São arquivos estáticos, então qualquer hospedagem serve:
- **Netlify / Vercel:** suba a pasta `site-top`. Os arquivos `_redirects` e `vercel.json` já deixam os links no formato `seudominio.com/s/nome-do-site`.
- **GitHub Pages:** ative o Pages no repositório. Os links ficam como `.../site-top/site.html?s=nome-do-site`.

Se quiser links mais curtos, preencha `publicBaseUrl` em `config.js`.

## 4. Cadastrar o site do cliente no Google
Depois de publicar, o próprio Site Top mostra o passo a passo do Google Search Console. Ele também tem um campo para colar o código de verificação, que é inserido automaticamente no site publicado.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | A plataforma: página inicial, login, painel e editor |
| `generator.js` | Modelos profissionais por segmento, usados sem Gemini |
| `site.html` | Mostra o site publicado de cada cliente |
| `config.js` | Suas chaves (Supabase, Gemini) |
| `supabase.sql` | Tabelas e regras de segurança do banco |
