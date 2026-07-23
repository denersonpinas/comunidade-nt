# WordPress Headless

Este boilerplate é preparado para consumir um WordPress como CMS headless, via REST API padrão (`/wp-json/wp/v2`).

## Configuração

1. No WordPress, garanta que a REST API está habilitada (padrão desde o WP 4.7).
2. Defina `WORDPRESS_API_URL` no `.env.local`, por exemplo:
   `https://cms.comunidadenovotempo.org/wp-json/wp/v2`
3. Se o WordPress exigir autenticação para algum endpoint, adicione o header correspondente em `services/api.ts`.

## Camadas envolvidas

- `services/endpoints.ts` — paths da API (`/posts`, `/pages`, `/media/:id`, `/categories`).
- `services/api.ts` — instância Axios (`wordpressApi`) com `baseURL = WORDPRESS_API_URL`.
- `services/wordpress.ts` — funções prontas: `getPosts`, `getPostBySlug`, `getPageBySlug`, `getMediaById`, `getCategories`.
- `types/wordpress.ts` — tipos `WordPressPost`, `WordPressPage`, `WordPressMedia`, `WordPressCategory`.

## Renderizando conteúdo HTML

Campos como `content.rendered` contêm HTML gerado pelo WordPress (podendo incluir blocos do Gutenberg). Sempre sanitize antes de renderizar:

```tsx
import { sanitizeHtml } from "@/lib/sanitize";

<div dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content.rendered) }} />;
```

## Revalidação sob demanda (webhooks)

Configure um plugin de webhook no WordPress (ex: WP Webhooks, ou um hook customizado em `functions.php`) para disparar, a cada publicação/atualização:

```
POST https://seu-site.com/api/revalidate?secret=REVALIDATE_SECRET
Content-Type: application/json

{ "path": "/blog/slug-do-post" }
```

Isso invalida o cache do Next.js (ISR) para aquele path imediatamente, sem esperar o `revalidate` padrão.

## Extensão

Para outros tipos de conteúdo (custom post types, ACF, menus), siga o mesmo padrão: adicione o endpoint, a função de service e o tipo correspondente — sem alterar a estrutura existente.
