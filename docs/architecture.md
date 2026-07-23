# Arquitetura

O projeto segue uma arquitetura em camadas dentro de `src/`, com o App Router do Next.js como ponto de entrada.

## Camadas

1. **App (`src/app`)** — rotas, layouts e route handlers. Responsável apenas por orquestrar dados (chamando `services`) e renderizar `components`.
2. **Components (`src/components`)** — divididos em `ui` (elementos de interface genéricos), `common` (estruturais, ex: Container, Grid) e `sections` (blocos de página compostos, ex: Hero, Footer).
3. **Services (`src/services`)** — única camada autorizada a falar com APIs externas (WordPress). Nenhum componente ou hook chama `axios` diretamente.
4. **Lib (`src/lib`)** — infraestrutura de suporte: geração de metadados (SEO) e sanitização de HTML.
5. **Hooks (`src/hooks`)** — lógica reutilizável de estado/efeitos, incluindo formulários (React Hook Form + Zod).
6. **Providers (`src/providers`)** — composição de context providers client-side, isolando o layout raiz de lógica de estado global.
7. **Config/Constants (`src/config`, `src/constants`)** — configuração de ambiente (validada com Zod) e constantes globais (rotas, etc.).
8. **Types (`src/types`)** — contratos TypeScript compartilhados, principalmente os modelos de dados do WordPress.

## Fluxo de dados

```
Page (app/**/page.tsx)
   -> services/wordpress.ts
        -> services/api.ts (instância Axios)
             -> WordPress REST API
   <- dados tipados (src/types/wordpress.ts)
   -> lib/sanitize.ts (sanitização de HTML)
   -> components/* (renderização)
```

## Segurança e cache

- `src/middleware.ts` aplica cabeçalhos de segurança em todas as rotas.
- `src/app/api/revalidate/route.ts` expõe um webhook para revalidação sob demanda (ISR), consumido pelo WordPress quando o conteúdo muda.

## Decisões

- **Sem Tailwind**: estilos são feitos com Sass + CSS Modules, mantendo baixo acoplamento entre markup e estilo global.
- **Sem chamadas diretas a API nos componentes**: garante testabilidade e um único ponto de mudança caso a fonte de dados mude.
- **Validação de ambiente com Zod**: falha rápido em caso de configuração incorreta, evitando erros silenciosos em produção.
