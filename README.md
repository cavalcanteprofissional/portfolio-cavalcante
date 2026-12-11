<div align="center">

![Thumbnail](public/images/og/card.png)

# Portfolio Cavalcante

**Data Analyst & AI Specialist**

[![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite_7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![WebGPU](https://img.shields.io/badge/WebGPU-TypeGPU-9059FF)](https://typegpu.com)
[![Motion](https://img.shields.io/badge/Motion-FF6B6B)](https://motion.dev)
[![Zustand](https://img.shields.io/badge/Zustand-443E38?logo=zustand&logoColor=white)](https://github.com/pmndrs/zustand)
[![i18next](https://img.shields.io/badge/i18next-232136?logo=i18next&logoColor=white)](https://www.i18next.com)
[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)](https://www.python.org)
[![Playwright](https://img.shields.io/badge/Playwright-E25A1C?logo=playwright&logoColor=white)](https://playwright.dev)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)](https://pages.github.com)

Meu portfólio pessoal — projetos, experimentos e um pouco do que sei fazer com dados, IA e código.

[Ver ao vivo →](https://cavalcanteprofissional.github.io/portfolio-cavalcante/)

</div>

## 🎬 Abertura inspirada no Super Mario World (SNES)

A abertura do portfólio é uma homenagem ao intro do **Super Mario World** (Super Nintendo): assinatura centralizada, um **chime de moeda** e a **revelação em íris** que abre o site — os mesmos elementos que marcam a transição clássica do jogo.

<div align="center">

![Abertura inspirada no Super Mario World (SNES)](docs/references/super-mario-world-intro-snes.gif)

<sub>Loop do vídeo de referência — [assistir ao MP4](docs/references/super-mario-world-intro-snes.mp4). Trecho original © Nintendo, usado apenas como referência visual.</sub>

</div>

---

## Funcionalidades

| Feature | Descrição |
|---------|-----------|
| **Abertura assinatura + íris** | Entrada limpa com a assinatura da marca + nome centralizados, chime de moeda e saída por **íris radial** abrindo o portfólio (≈1,2s, respeita `prefers-reduced-motion`) |
| **ProfileLight 3D** | Foto de perfil com iluminação relight em tempo real via WebGPU — luz neon azul/ciano/roxo que segue o mouse ou orbita automaticamente |
| **CookieConsent** | Modal estilo BIOS com duas etapas (consent + política de privacidade), typing animation e click-outside para fechar |
| **Certificações** | 10 certificados com **instituição**, **carga horária** e link para o PDF (ex.: IA pela UFC, Banco de Dados, Engenharia de Software) |
| **Dark/Light mode** | Toggle manual com preferência persistida (padrão dark) |
| **3 idiomas** | Português, English, Español (i18next) |
| **Nav com scroll ativo** | Destaca a seção atual durante a navegação |
| **Projetos curados** | 20 projetos com **destaques** (`featured` + `order`), demo, código e status (🟢 concluído / 🟡 em andamento) |
| **TechStack real** | Baseado nos projetos do GitHub, agrupado em 6 categorias (linguagens, IA, dados, frontend, backend, DevOps) |
| **Currículo automático** | Pipeline Python gera PDFs em PT/EN/ES via mBART-large-50 + Playwright |
| **Chatbot IA (RAG)** | Widget estilo WhatsApp respondendo do currículo via pgvector + Groq (veja [Chatbot IA (RAG)](#chatbot-ia-rag)) |
| **Painel admin** | Página própria em `/admin` para orçamentos e analytics (com export CSV) |
| **Analytics self-host** | Umami (MIT) no GCP Cloud Run + Postgres do Supabase, consent-gated |
| **FAQ estruturada** | Dados JSON-LD para rich results no Google |
| **Acessibilidade** | Skip-to-content, reduced-motion, aria-labels |
| **Performance** | Lazy loading, code splitting, WebP otimizado e animações de entrada removidas para evitar travamentos |

## Stack

| Camada | Tecnologias |
|--------|-------------|
| **Frontend** | React 19 + TypeScript + Tailwind CSS |
| **Build** | Vite 7 + unplugin-typegpu |
| **GPU** | TypeGPU (WebGPU compute + render) + ML depth estimation |
| **Animação** | Motion (motion.dev) |
| **Estado** | Zustand |
| **i18n** | i18next + react-i18next |
| **Ícones** | Lucide React + React Icons |
| **Chat** | react-markdown (respostas formatadas) |
| **Backend** | Cloudflare Worker (TypeScript) + Supabase (Postgres + Auth) |
| **IA (RAG)** | Cloudflare Workers AI (`@cf/baai/bge-m3`) · Supabase pgvector (HNSW) · Groq (`groq/compound-mini`) |
| **Email/PDF** | Brevo + pdf-lib |
| **Analytics** | Umami self-host (Cloud Run) — consent-gated |
| **Currículo** | Python + mBART-large-50 + Jinja2 + Playwright |
| **Teste** | Playwright (E2E) |
| **Deploy** | GitHub Actions + GitHub Pages (site) · Wrangler (Worker) · Cloud Run (Umami) |

## Rodar local

> Requer Node.js **>= 20.19** (veja `engines` no `package.json`).

```bash
npm install        # instalar dependências
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção
npm run preview    # preview do build
```

### Qualidade

```bash
npm run typecheck  # checagem de tipos (tsc -b)
npm run lint       # lint (ESLint flat config)
npm run test       # testes E2E (Playwright)
```

### Gerar currículos (PDF)

```bash
pip install transformers torch sentencepiece sacremoses jinja2 python-frontmatter pyyaml playwright
playwright install chromium
python resume/build.py
```

Crie um `.env.local` na raiz com seu token do Hugging Face (opcional — acelera downloads):

```
HF_TOKEN=hf_seu_token_aqui
```

Os PDFs são gerados em `public/cv/` e versionados no repo. Edite `resume/curriculo-fonte.md` para atualizar — a pipeline traduz e renderiza em PT/EN/ES automaticamente.

## Backend real (orçamentos / admin)

O site tem um backend gratuito para o fluxo de orçamento: **Supabase** (banco + auth), **Cloudflare Worker** (API/PDF/email) e **Brevo** (disparo de email). O admin é uma página separada em `admin.html` (também acessível como `/admin`); o antigo `#/admin` redireciona automaticamente.

### Variáveis do frontend (`.env`)

```bash
VITE_SUPABASE_URL=          # pública (anon key)
VITE_SUPABASE_ANON_KEY=     # pública (sb_publishable_...)
VITE_UMAMI_WEBSITE_ID=      # pública — website do seu instance Umami (self-host)
VITE_UMAMI_SRC=             # pública — script do seu Cloud Run (ex.: https://…run.app/track.js)
VITE_WORKER_URL=            # pública — URL do Cloudflare Worker
```

### Worker (pasta `worker/`)

```bash
cd worker
npm install
npx wrangler login
npx wrangler secret put BREVO_API_KEY       # secreto — nunca no repo
npx wrangler secret put SERVICE_ROLE_KEY   # service_role NOVA (rotacionada) — nunca no repo
npx wrangler secret put SUPABASE_URL       # chave pública (pode ser variável vars)
npx wrangler dev        # teste local
npx wrangler deploy     # deploy
```

Dica: `npm run worker:env` regenera o `worker/.dev.vars` a partir do `.env.local` da raiz, e `npm run worker:dev` já sobe o Wrangler em modo remoto.

### Umami (analytics self-host no GCP Cloud Run)

O analytics sai do **Umami Cloud (API paga)** e vira **self-host gratuito (MIT)** — a image
`ghcr.io/umami-software/umami:postgresql-latest` roda no **GCP Cloud Run** (deploy no próprio
`deploy.yml`, pulado com notice se as secrets GCP não existirem) com o **Postgres do Supabase**
(session pooler, porta 5432 — suporta a migração do boot). Sem API paga: a `UMAMI_API_KEY` é
gerada **no painel do próprio instance** (`Settings → API Keys`) depois do primeiro deploy.

- **Front**: `VITE_UMAMI_SRC` aponta pro seu Cloud Run (`https://<servico>-<hash>-<regiao>.run.app/track.js`)
  e `VITE_UMAMI_WEBSITE_ID` é o website criado no instance. Ambos entram no build do CI via
  **GitHub Secrets** (`secrets.*` — valores públicos, mas não hardcoded no workflow).
- **Worker**: var `UMAMI_API_BASE` (`wrangler.toml`) + `UMAMI_WEBSITE_ID` + secret `UMAMI_API_KEY`;
  o proxy `GET /admin/analytics` e o `Admin.tsx` (CSV incluso) continuam iguais.
- **CI/GCP**: GitHub Secrets `GCP_SA_KEY` (service account JSON), `GCP_PROJECT`, `GCP_REGION`,
  `DATABASE_URL` (session pooler) e `APP_SECRET` (aleatório, ex.: `openssl rand -hex 32`).
- **Nota**: free tier do Cloud Run cobre o portfolio; a 1ª visita do dia pode sofrer cold start (~5–15s).

> ⚠️ **Segurança:** credenciais secretas só entram via `wrangler secret put`, nunca no chat nem no bundle. O `service_role` antigo (postado em chat) foi tratado como comprometido e deve ser rotacionado.

O banco é definido em `supabase/` (**não versionado** — `.gitignore`), aplicado
manualmente no SQL Editor do Supabase nesta ordem: `schema.sql` (objetos) → `rls.sql`
(RLS deny-all + privilégios: `services` leitura pública via view `services_public`;
`orcamentos`/`chat_docs` só o Worker acessa via `service_role`) → `seed.sql` (serviços).

## Chatbot IA (RAG)

O site tem um assistente virtual estilo **WhatsApp** (FAB no canto inferior direito) que
responde dúvidas sobre o currículo usando **RAG** (*Retrieval-Augmented Generation*): a
pergunta é convertida em **embedding**, os trechos mais relevantes do currículo são buscados
por **similaridade vetorial** (pgvector) e a resposta é gerada pela **Groq** usando
exclusivamente esse contexto.

### Fluxo (sequência)

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend (ChatBot.tsx)
    participant W as Cloudflare Worker
    participant AI as Workers AI
    participant DB as Supabase (pgvector)
    participant G as Groq

    U->>F: pergunta (pt/en/es)
    F->>W: POST /chat {message, lang, history}
    W->>W: validação + rate-limit (20/h)
    W->>AI: embed(message) — @cf/baai/bge-m3
    AI-->>W: vetor 1024 dims
    W->>DB: rpc match_chat_docs(vetor, top-k=6, lang)
    DB-->>W: chunks relevantes do currículo
    W->>W: buildSystemPrompt(contexto + serviços, sem preços)
    W->>G: chat.completions — groq/compound-mini
    G-->>W: resposta
    W-->>F: { answer }
    F-->>U: bolha + avatar do assistente
```

### Arquitetura

```mermaid
flowchart LR
    subgraph FE["Frontend (React)"]
        CB["ChatBot.tsx<br/>FAB z-58 · painel · histórico sessionStorage"]
        API["lib/api.ts<br/>chatWithBot()"]
    end
    subgraph WK["Cloudflare Worker"]
        R["rag.ts<br/>embed · retrieve · prompt · askGroq"]
        RT["/chat<br/>rate-limit 20/h · validação"]
        SRV["listPublicServices<br/>(sem preços)"]
    end
    subgraph SW["Supabase"]
        PG["chat_docs<br/>pgvector 1024 · HNSW cosine"]
        FN["match_chat_docs<br/>(fallback pt)"]
    end
    subgraph IA["Provedores"]
        WAI["Workers AI<br/>@cf/baai/bge-m3"]
        GQ["Groq<br/>groq/compound-mini"]
        WA["WhatsApp / orçamento<br/>(handoff)"]
    end

    API --> RT
    RT --> R
    R --> WAI
    R --> PG --> FN
    FN --> R
    R --> SRV
    R --> GQ
    R --> WA
```

### Conhecimento (chunks)

As informações vêm de **7 fontes** (`scripts/ingest.mjs`, Onda 1.24): `curriculo`
(`resume/curriculo-fonte.md`) · `cv-pdf` (`resume/cv_br_lucas_cavalcante.pdf` via `pdf-parse`) ·
`content` (`CONTENT.md`: meta/stats/empresas/disponibilidade) · `faq` · `projetos` · `servicos` ·
`experiencias` — em **pt/en/es** (≈159 chunks). No banco, `supabase/schema.sql` (fonte única,
**não versionado**) cria a tabela `chat_docs` (pgvector 1024 + HNSW cosine, coluna `source`,
RLS deny-all — só `service_role`) e a rpc `match_chat_docs` em plpgsql com fallback de idioma:
**prioriza `lang`, completando com `pt` só se faltar**. Aplicado **manualmente no SQL Editor**
na ordem `schema.sql` → `rls.sql` → `seed.sql`. A ingestão gera chunks, embeddings via REST do Workers AI (`@cf/baai/bge-m3`) e faz **delete-then-insert por fonte** (idempotente):

```bash
node scripts/ingest.mjs --list  # pré-visualiza fontes/chunks sem persistir
npm run ingest                  # curriculo + cv-pdf + content + faq + projetos + servicos + experiencias
```

Requer `SERVICE_ROLE_KEY`, `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` no `.env.local`
(o token Cloudflare precisa da permissão **Workers AI:Edit**) e o
`supabase/schema.sql` → `rls.sql` → `seed.sql` aplicados no SQL Editor.

> **Estado atual (2026-09-11):** corpus **ingerido** — 159 chunks / 7 fontes no
> `chat_docs`. Re-rode `npm run ingest` sempre que o CV/CONTENT.md/i18n mudarem
> (delete-then-insert por fonte, idempotente).

### Limites atuais & segurança

- **Rate limit**: 20 mensagens/h por IP (`Retry-After` no 429) — orçamento free-tier.
- **Guardrails (Onda 1.24)**: `MIN_SCORE` 0.30 descarta chunks irrelevantes; **prompt injection**
  e **conteúdo sensível** são bloqueados antes do RAG (resposta neutra + `logViolation` estruturado);
  system prompt blindado (pt/en/es) e `validateAnswer` pós-geração.
- **Contexto restrito**: o sistema de prompt manda responder só com o contexto + serviços
  públicos; **não inventa preços** e faz handoff para WhatsApp/orçamento.
- **Sem chave Groq**: responde 503 amigável (o front cai no fallback demo).
- **Secrets**: `GROQ_API_KEY` e `SERVICE_ROLE_KEY` só no Worker (`wrangler secret put`);
  localmente ficam centralizadas no `.env.local` da raiz — `npm run worker:env` regenera o
  `worker/.dev.vars` a partir dele (rode antes do `wrangler dev` ou use `npm run worker:dev`);
  produção vem dos GitHub Secrets via CI (passo "Sync Worker secrets" do `deploy.yml`);
  `chat_docs`/`orcamentos` com **RLS deny-all** (policy explícita `*_deny_anon_auth`) — único acesso é o Worker via `service_role`
  (que bypasseia RLS); `match_chat_docs` revogada p/ anon/authenticated.

## Arquitetura

```
portfolio-cavalcante/
├── index.html · admin.html        # entradas MPA (site + painel admin)
├── src/
│   ├── components/     # BootScreen, ProfileLight, CookieConsent, Certifications, Hero, QuoteModal…
│   ├── i18n/           # traduções pt/en/es (i18next)
│   ├── stores/         # Zustand (boot, theme, consent)
│   ├── lib/typegpu/    # WebGPU renderer, shaders WGSL, ML inference, light control
│   ├── lib/            # api.ts, supabase.ts, analytics.ts, pricing.ts, constants.ts, motion/
│   ├── pages/          # Admin.tsx (página própria — admin.html + /admin)
│   ├── admin/          # main.tsx do admin (MPA separado do bundle do site)
│   ├── data/           # projects.json (curadoria: featured/order/status), services.ts
│   └── index.css       # Tailwind + efeitos CRT/glow/neon
├── public/
│   ├── companies/      # logos das empresas (SVG)
│   ├── images/         # og, profile, map, navbar, chat
│   ├── icons/          # logo-512.png + derivados
│   ├── cv/             # PDFs versionados
│   ├── documents/      # certifications/ (PDFs dos certificados)
│   └── robots.txt · sitemap.xml · site.webmanifest
├── docs/
│   └── references/     # material de referência fora do build (abertura: MP4 + GIF)
├── MANIFEST.md         # manifesto do projeto (identidade, stack, comandos, deploy)
├── branding/
│   └── favicon.ai      # fonte da marca (só *.ai versionado)
├── scripts/
│   ├── generate-icons.mjs    # logo-512.png → ícones PWA/favicon
│   ├── ingest.mjs            # ingestão RAG (7 fontes → pgvector)
│   └── sync-worker-env.mjs   # .env.local → worker/.dev.vars
├── resume/
│   ├── curriculo-fonte.md         # fonte editável (front-matter)
│   ├── translate.py · build.py    # mBART + orquestração
│   ├── render_pdf.py · template.html
│   └── cv_br_lucas_cavalcante.pdf # PDF base (também usado no RAG)
├── worker/
│   ├── src/
│   │   ├── index.ts      # rotas: /orcamento · /admin · /chat
│   │   ├── rag.ts        # embed · retrieve · prompt · Groq
│   │   ├── email.ts · pdf.ts  # Brevo + pdf-lib
│   │   └── pricing.ts · supabase.ts · types.ts
│   └── wrangler.toml     # vars, binding AI, cron anti-pausa
├── e2e/
│   ├── portfolio.spec.ts · quality.spec.ts
│   └── artifacts.spec.ts · consent.ts
├── supabase/             # LOCAL/não versionado: schema.sql · rls.sql · seed.sql
├── .github/workflows/deploy.yml  # CI: Pages + Worker + Cloud Run
├── vite.config.ts · tailwind.config.js · postcss.config.js
├── eslint.config.js · playwright.config.ts
└── package.json · tsconfig*.json · requirements.txt · pyproject.toml
```

## Referências

| Arquivo | Descrição |
|---------|-----------|
| [CHANGELOG.md](CHANGELOG.md) | Histórico completo de versões (semver), desde v1.0.0 até a versão atual — inclui listas de tarefas, melhorias e correções por release |
| [LICENSE](LICENSE) | Licença MIT — Copyright (c) 2026 Lucas Cavalcante |
| [CONTENT.md](CONTENT.md) | Guia de conteúdo para manutenção do site (textos, imagens, dados de projetos e experiências) |
| [TODO.md](TODO.md) | Roadmap de melhorias planejadas, backlog de features e notas de arquitetura |
| [MANIFEST.md](MANIFEST.md) | Manifesto técnico do projeto: identidade, stack, estrutura, comandos, variáveis de ambiente, fontes de verdade e deploy |
| [docs/references/](docs/references/) | Material de referência visual fora do build — vídeo original (`.mp4`) e loop otimizado (`.gif`) da abertura inspirada no Super Mario World (SNES) |

---

Feito com React 19, TypeGPU e muito café. :wave:
