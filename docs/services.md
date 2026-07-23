# Services

## Regra principal

**Nenhum componente chama API diretamente.** Toda comunicação HTTP passa por `src/services`.

## Arquivos

- **`services/api.ts`** — cria e exporta a instância central do Axios (`wordpressApi`), com timeout, headers padrão e interceptor de erro para log em desenvolvimento.
- **`services/endpoints.ts`** — centraliza todas as URLs/paths da REST API do WordPress. Nenhuma string de endpoint deve existir fora deste arquivo.
- **`services/wordpress.ts`** — funções de alto nível (`getPosts`, `getPostBySlug`, `getPageBySlug`, `getMediaById`, `getCategories`) que combinam `api.ts` + `endpoints.ts` e retornam dados já tipados (`src/types/wordpress.ts`).

## Uso

```ts
import { getPostBySlug } from "@/services/wordpress";

const post = await getPostBySlug("meu-post");
```

## Adicionando um novo endpoint

1. Adicione o path em `services/endpoints.ts`.
2. Crie a função correspondente em `services/wordpress.ts` (ou em um novo arquivo de service, se for outra fonte de dados).
3. Adicione/atualize o tipo em `src/types`.
4. Consuma a função a partir de `app/**/page.tsx` ou de um componente de `sections`.

## Erros

O interceptor de resposta em `api.ts` loga erros no console apenas fora de produção. Trate erros de negócio (404, validação) no service ou na página que o consome — não deixe a UI quebrar silenciosamente.
