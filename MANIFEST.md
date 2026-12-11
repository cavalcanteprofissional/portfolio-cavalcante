# MANIFEST — Portfolio Cavalcante

> Manifesto técnico do repositório: identidade, propósito, stack, estrutura, comandos,
> configuração e deploy. Conteúdo textual fica em [CONTENT.md](CONTENT.md), histórico em
> [CHANGELOG.md](CHANGELOG.md), roadmap em [TODO.md](TODO.md) e a visão geral em
> [README.md](README.md).

## 1. Identidade

| Campo | Valor |
|-------|-------|
| Nome | Lucas Cavalcante dos Santos |
| Título | Analista de Dados & IA (Data Analyst & AI Specialist) |
| Localização | Fortaleza – CE, Brasil |
| Site | https://cavalcanteprofissional.github.io/portfolio-cavalcante/ |
| Email | cavalcanteprofissional@outlook.com |
| Telefone | +55 85 99685-9051 |
| LinkedIn | https://linkedin.com/in/cavalcante-Lucas |
| GitHub | https://github.com/cavalcanteprofissional |
| Lattes | https://lattes.cnpq.br/7686247677030579 |

## 2. Propósito

Portfólio pessoal que reúne projetos de dados, IA e desenvolvimento — com curadoria de
20 projetos, certificações, experiências profissionais, currículo gerado em 3 idiomas,
chatbot RAG, painel admin de orçamentos e analytics self-host. A abertura faz uma
homenagem ao intro do Super Mario World (SNES); a referência visual fica em
[`docs/references/`](docs/references/).

## 3. Stack

| Camada | Tecnologias |
|--------|-------------|
| Frontend | React 19 + TypeScript + Tailwind CSS |
| Build | Vite 7 + unplugin-typegpu (MPA: `index.html` + `admin.html`) |
| GPU | TypeGPU (WebGPU compute + render) + ML depth estimation |
| Animação | Motion (motion.dev) |
| Estado | Zustand (boot, theme, consent) |
| i18n | i18next + react-i18next (pt/en/es) |
| Ícones | Lucide React + React Icons |
| Chat | react-markdown |
| Backend | Cloudflare Worker (TypeScript) + Supabase (Postgres + Auth) |
| IA (RAG) | Cloudflare Workers AI (`@cf/baai/bge-m3`) · Supabase pgvector (HNSW) · Groq (`groq/compound-mini`) |
| Email/PDF | Brevo + pdf-lib |
| Analytics | Umami self-host (GCP Cloud Run) — consent-gated |
| Currículo | Python + mBART-large-50 + Jinja2 + Playwright |
| Testes | Playwright (E2E) |
| Deploy | GitHub Actions + GitHub Pages · Wrangler (Worker) · Cloud Run (Umami) |

## 4. Estrutura de alto nível

| Caminho | Função |
|---------|--------|
| `src/` | Aplicação React (componentes, páginas, i18n, stores, lib/typegpu) |
| `public/` | Assets copiados no build (imagens, ícones, CVs, certificados, SEO) |
| `docs/references/` | Material de referência fora do build (vídeo + GIF da abertura) |
| `branding/` | Fonte da marca (`favicon.ai`; só `*.ai` versionado) |
| `scripts/` | Ícones, ingestão RAG e sincronização de secrets do Worker |
| `resume/` | Pipeline Python de currículos (fonte única + tradução + PDF) |
| `worker/` | Cloudflare Worker (API, orçamentos, PDF, e-mail, RAG, analytics) |
| `e2e/` | Testes E2E (Playwright) |
| `supabase/` | SQL local, não versionado (`schema.sql`, `rls.sql`, `seed.sql`) |
| `.github/` | CI/CD (`deploy.yml`) |
| `MANIFEST.md` | Este manifesto |

## 5. Comandos

| Comando | Descrição |
|---------|-----------|
| `npm install` | Instala dependências (Node.js >= 20.19) |
| `npm run dev` | Servidor de desenvolvimento (http://localhost:5173) |
| `npm run build` | `tsc -b && vite build` (gera `dist/`) |
| `npm run preview` | Preview do build |
| `npm run typecheck` | Checagem de tipos (`tsc -b`) |
| `npm run lint` | ESLint (flat config) |
| `npm run test` | Testes E2E (Playwright) |
| `npm run icons` | Gera ícones PWA/favicon a partir de `public/icons/logo-512.png` |
| `npm run ingest` | Ingestão RAG (7 fontes → pgvector) |
| `npm run worker:env` | `.env.local` → `worker/.dev.vars` |
| `npm run worker:dev` | Sobe o Wrangler em modo remoto (porta 8787) |
| `python resume/build.py` | Gera os currículos PT/EN/ES em `public/cv/` |

## 6. Variáveis de ambiente

Apenas nomes — nunca versione valores. Detalhes e chaves no [`.env.example`](.env.example).

### Frontend (`VITE_*`, públicas)
`VITE_SUPABASE_URL` · `VITE_SUPABASE_ANON_KEY` · `VITE_UMAMI_WEBSITE_ID` ·
`VITE_UMAMI_SRC` · `VITE_WORKER_URL`

### Local / ingestão / currículo
`HF_TOKEN` · `SERVICE_ROLE_KEY` · `CLOUDFLARE_ACCOUNT_ID` · `CLOUDFLARE_API_TOKEN`

### Worker — vars públicas (`wrangler.toml`)
`SUPABASE_URL` · `ALLOWED_ORIGINS` · `FROM_EMAIL` · `OWNER_EMAIL` · `ADMIN_EMAILS` ·
`UMAMI_API_BASE` · `UMAMI_WEBSITE_ID`

### Worker — secrets
`SERVICE_ROLE_KEY` · `BREVO_API_KEY` · `UMAMI_API_KEY` · `GROQ_API_KEY`

### CI (GitHub Secrets)
`APP_SECRET` · `BREVO_API_KEY` · `CLOUDFLARE_ACCOUNT_ID` · `CLOUDFLARE_API_TOKEN` ·
`DATABASE_URL` · `GCP_PROJECT` · `GCP_REGION` · `GCP_SA_KEY` · `GROQ_API_KEY` ·
`HF_TOKEN` · `SERVICE_ROLE_KEY` · `UMAMI_API_KEY` · `VITE_UMAMI_SRC` ·
`VITE_UMAMI_WEBSITE_ID`

## 7. Fontes de verdade

| Dado | Fonte |
|------|-------|
| Currículo (PT) | [`resume/curriculo-fonte.md`](resume/curriculo-fonte.md) |
| Textos/conteúdo do site | [`CONTENT.md`](CONTENT.md) e `src/i18n/index.ts` |
| Projetos | [`src/data/projects.json`](src/data/projects.json) |
| Experiências/empresas | `src/data/experiences.json` · `src/data/companies.json` |
| Serviços e preços | `src/data/services.ts` · `src/lib/pricing.ts` |
| Schema do banco | `supabase/schema.sql` (aplicado manualmente no SQL Editor) |
| Referência da abertura | [`docs/references/`](docs/references/) |
| Histórico de versões | [`CHANGELOG.md`](CHANGELOG.md) (semver) |

## 8. Build e assets

- O Vite copia `public/` para `dist/` e usa `index.html` + `admin.html` como entradas MPA.
- `docs/` **não** entra no build (material de referência).
- Ignorados no git: `node_modules/`, `dist/`, `supabase/`, `resume/output/`,
  `resume/__pycache__/`, `playwright-report/`, `test-results/`, `.env*.local`.
- `branding/` versiona apenas `*.ai`; `public/cv/` mantém os PDFs versionados.

## 9. Deploy

- **Site:** GitHub Pages via `.github/workflows/deploy.yml`, base `/portfolio-cavalcante/`.
- **Worker:** Cloudflare Workers (`worker/wrangler.toml`) via Wrangler.
- **Analytics:** Umami self-host no GCP Cloud Run + Postgres do Supabase (consent-gated).
- **Banco:** Supabase; `schema.sql` → `rls.sql` → `seed.sql` aplicados manualmente.

## 10. Convenções

- Três idiomas (pt/en/es) com fallback para `pt`.
- Versionamento semver documentado no `CHANGELOG.md`.
- Analytics só após consentimento explícito.
- Segredos apenas via `wrangler secret put` / GitHub Secrets, nunca no bundle.

## 11. Licença e créditos

Código sob licença MIT — Copyright (c) 2026 Lucas Cavalcante (veja [LICENSE](LICENSE)).
O trecho de referência do Super Mario World (SNES) pertence à Nintendo e é usado apenas
como inspiração visual em `docs/references/`.
