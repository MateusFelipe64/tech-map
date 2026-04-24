# TechMap

Agregador de vagas tech brasileiras classificadas por nível via heurística e IA.

## Como rodar

```bash
# Pré-requisitos: Node 20+, pnpm 9+
npm install -g pnpm

# Instalar dependências
pnpm install

# Rodar em desenvolvimento
pnpm dev         # http://localhost:3000
```

## Variáveis de ambiente

Copie `.env.example` para `.env.local` em `apps/web/`:

```bash
cp .env.example apps/web/.env.local
```

| Variável | Obrigatório | Descrição |
|---|---|---|
| `ANTHROPIC_API_KEY` | Não | Habilita classificação IA para vagas ambíguas. Sem ela, só a heurística é usada. |
| `GITHUB_TOKEN` | Não | Aumenta o rate limit de 60 para 5000 req/h. |

## Estrutura

```
techmap/
├── apps/web/                 # Next.js 14 (App Router) — landing + painel
│   ├── app/page.tsx          # Landing (/)
│   ├── app/painel/page.tsx   # Painel (/painel)
│   └── app/api/              # Route handlers (vagas, classify)
├── packages/
│   ├── types/                # Tipos TypeScript + schemas Zod
│   ├── ui/                   # Design system (Button, Card, Badge…)
│   ├── api-client/           # Fetch GitHub + fallback para fixtures
│   ├── classifier/           # Classificador heurístico de nível
│   └── funnel/               # Funil SaaS + health score + onboarding
└── fixtures/                 # Dados de fallback (vagas-front/back.json)
```

## Como a IA é usada

1. **Heurística primeiro** (`packages/classifier`): analisa título e labels com regex PT-BR/EN. Funciona sem qualquer API key.

2. **IA como refinamento** (`apps/web/app/api/classify/route.ts`): quando `ANTHROPIC_API_KEY` está configurada, vagas com nível `"A verificar"` são enviadas ao `claude-haiku-4-5`. A chave **nunca** chega ao cliente — apenas ao Route Handler server-side.

## Scripts

```bash
pnpm dev          # Sobe o Next.js em localhost:3000
pnpm build        # Build de produção (todos os pacotes)
pnpm typecheck    # TypeScript em todos os pacotes
pnpm lint         # ESLint em todos os pacotes
pnpm test         # Vitest (classifier + funnel, cobertura ≥80%)
pnpm format       # Prettier
```
