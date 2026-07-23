# Convenções

## Componentes

Ver [`docs/components.md`](components.md) para o padrão de 4 arquivos por componente.

## Nomenclatura

- Componentes: `PascalCase` (`Button.tsx`, `Hero.tsx`).
- Hooks: `camelCase` prefixado com `use` (`useContactForm.ts`).
- Services/utils/lib: `camelCase` (`getPostBySlug`, `formatDate`).
- Tipos e interfaces: `PascalCase` (`ButtonProps`, `WordPressPost`).
- Arquivos SCSS parciais: prefixo `_` quando forem parciais Sass (`_variables.scss`).

## Imports

- Use sempre o alias `@/*` para imports absolutos a partir de `src/` em arquivos `.ts`/`.tsx`.
- Em arquivos `.scss`, use caminhos relativos (o resolvedor de Sass do Next não garante suporte ao alias `@/`).

## Componentes de servidor vs. cliente

- Padrão: Server Component (sem `"use client"`).
- Use `"use client"` apenas quando o componente usa `useState`, `useEffect`, eventos do DOM, ou hooks de formulário (React Hook Form).

## Services

- Nenhuma chamada `axios`/`fetch` fora de `src/services`.
- Nenhuma URL de API fora de `src/services/endpoints.ts`.

## Formulários

- Sempre usar `react-hook-form` + `zod` via `@hookform/resolvers/zod`, seguindo o padrão de `src/hooks/useContactForm.ts`.

## Commits

Siga [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`...). O hook do Husky (`pre-commit`) roda `lint-staged` automaticamente antes de cada commit.

## Variáveis de ambiente

- Nunca acesse `process.env` diretamente em código de aplicação — leia sempre via `src/config/env.ts` (validado com Zod).
