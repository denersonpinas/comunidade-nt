# Segurança

## Cabeçalhos (`src/middleware.ts`)

Aplicados globalmente (exceto assets estáticos e favicon):

| Cabeçalho                   | Valor                                              | Motivo                                   |
| ---------------------------- | --------------------------------------------------- | ----------------------------------------- |
| `Content-Security-Policy`    | Política restritiva, `default-src 'self'`           | Mitiga XSS e injeção de conteúdo externo |
| `Referrer-Policy`             | `strict-origin-when-cross-origin`                   | Reduz vazamento de informação de referrer |
| `X-Frame-Options`             | `DENY`                                              | Previne clickjacking                     |
| `X-Content-Type-Options`      | `nosniff`                                           | Previne MIME sniffing                    |
| `Permissions-Policy`          | Desabilita câmera, microfone e geolocalização por padrão | Reduz superfície de APIs sensíveis |

A CSP pode ser estendida via variáveis de ambiente `CSP_EXTRA_IMG_SRC` e `CSP_EXTRA_CONNECT_SRC` (ex: para liberar o domínio de mídia do WordPress).

## Sanitização de conteúdo

Campos HTML vindos do WordPress (`content.rendered`, `excerpt.rendered`) **nunca** devem ser injetados sem sanitização. Use sempre `sanitizeHtml()` de `src/lib/sanitize.ts` (baseado em DOMPurify) antes de `dangerouslySetInnerHTML`.

## Variáveis de ambiente

- `.env.example` documenta todas as variáveis necessárias.
- `.env.local` nunca deve ser commitado (já está no `.gitignore`).
- `src/config/env.ts` valida as variáveis com Zod na inicialização, falhando rápido se algo estiver ausente ou inválido.

## Webhook de revalidação

`POST /api/revalidate?secret=...` exige o segredo `REVALIDATE_SECRET`. Sem o segredo correto, a requisição retorna `401`.

## Extensões futuras

O `middleware.ts` está estruturado para receber facilmente novas regras (autenticação, rate limiting, redirecionamentos) sem impactar o restante do projeto.
