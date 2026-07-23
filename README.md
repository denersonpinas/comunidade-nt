# Comunidade Novo Tempo

Boilerplate institucional em Next.js (App Router), TypeScript e Sass, preparado para integração futura com **WordPress Headless via REST API**.

## Stack

- Next.js (App Router) + React + TypeScript
- Sass (SCSS Modules) — sem Tailwind
- ESLint + Prettier + Husky + lint-staged
- Axios para comunicação HTTP
- Zod para validação de schemas e variáveis de ambiente
- React Hook Form + @hookform/resolvers
- clsx para composição de classes
- DOMPurify para sanitização de HTML vindo do WordPress

## Instalação

```bash
npm install
cp .env.example .env.local
```

Preencha `.env.local` com a URL da sua instância WordPress (`WORDPRESS_API_URL`) e um segredo para o webhook de revalidação (`REVALIDATE_SECRET`).

## Execução

```bash
npm run dev       # ambiente de desenvolvimento (http://localhost:3000)
npm run build     # build de produção
npm run start     # servir o build de produção
```

## Scripts

| Script            | Descrição                              |
| ----------------- | --------------------------------------- |
| `dev`              | Sobe o servidor de desenvolvimento      |
| `build`            | Gera o build de produção                |
| `start`            | Serve o build de produção               |
| `lint`             | Roda o ESLint                           |
| `lint:fix`         | Roda o ESLint corrigindo o que for possível |
| `format`           | Formata o projeto com Prettier          |
| `format:check`     | Verifica formatação sem alterar arquivos |
| `typecheck`        | Roda o compilador TypeScript sem emitir arquivos |

## Estrutura

Veja o detalhamento completo em [`docs/folder-structure.md`](docs/folder-structure.md). Resumo:

```
src/
  app/            # rotas (App Router)
  components/
    ui/           # componentes de interface reutilizáveis (Button, Input...)
    common/       # componentes estruturais (Container, Grid...)
    sections/     # seções de página (Hero, Footer...)
  services/       # toda comunicação HTTP (nunca chamada direto do componente)
  hooks/          # hooks customizados
  lib/            # helpers de infraestrutura (metadata, sanitização)
  types/          # tipos e interfaces compartilhados
  utils/          # funções utilitárias puras
  styles/         # arquitetura Sass (abstracts, base, layout, components, pages)
  providers/      # composição de context providers
  config/         # configuração de ambiente e do site
  constants/      # constantes globais (rotas, etc.)
  assets/         # imagens e ícones
  middleware.ts   # cabeçalhos de segurança
```

## Convenções

Documentadas em [`docs/conventions.md`](docs/conventions.md). Cada componente segue o padrão:

```
Component/
  Component.tsx
  Component.module.scss
  Component.types.ts
  index.ts
```

## WordPress Headless

Toda comunicação com o WordPress passa por `src/services/wordpress.ts`, que usa a instância Axios de `src/services/api.ts` e os endpoints centralizados em `src/services/endpoints.ts`. Detalhes em [`docs/wordpress.md`](docs/wordpress.md).

## Fluxo da aplicação

1. Página (`app/**/page.tsx`) chama uma função de `services/wordpress.ts`.
2. O service faz a requisição via Axios (`services/api.ts`) para a REST API do WordPress.
3. O HTML retornado (`rendered`) é sanitizado com `lib/sanitize.ts` antes de ser exibido.
4. Metadados de SEO são gerados com `lib/metadata.ts` em `generateMetadata`.
5. Atualizações de conteúdo no WordPress disparam um webhook para `app/api/revalidate/route.ts`, que revalida a página (ISR sob demanda).

## Documentação completa

- [Arquitetura](docs/architecture.md)
- [Componentes](docs/components.md)
- [Services](docs/services.md)
- [Estilos (SCSS)](docs/styles.md)
- [Segurança](docs/security.md)
- [SEO](docs/seo.md)
- [WordPress Headless](docs/wordpress.md)
- [Deploy](docs/deployment.md)
- [Convenções](docs/conventions.md)
- [Estrutura de pastas](docs/folder-structure.md)
