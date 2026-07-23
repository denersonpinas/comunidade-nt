# SEO

## `lib/metadata.ts`

Helper central para geração de metadados do Next.js (`generateMetadata` / export `metadata`). Gera automaticamente:

- `title` (com sufixo do nome do site) e `description`
- `alternates.canonical`
- `robots` (indexável por padrão, com opção `noIndex`)
- Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, etc.)
- Twitter Card (`summary_large_image`)

## Uso em uma página

```tsx
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Sobre nós",
  description: "Conheça a história da Comunidade Novo Tempo.",
  path: "/sobre",
});
```

Para conteúdo dinâmico (posts do WordPress), use `generateMetadata` (async) buscando o post via `services/wordpress.ts` e passando `title`/`description` reais.

## Configuração

- `NEXT_PUBLIC_SITE_URL` define a base para URLs canônicas e Open Graph — configure corretamente em cada ambiente (dev, staging, produção).
- `siteConfig` (`src/config/site.ts`) centraliza nome, descrição padrão, locale e imagem OG padrão do site.

## Próximos passos recomendados

- Gerar `sitemap.xml` dinamicamente via `app/sitemap.ts` consumindo `services/wordpress.ts`.
- Gerar `robots.txt` dinâmico via `app/robots.ts` se as regras variarem por ambiente (já existe um `public/robots.txt` estático como ponto de partida).
