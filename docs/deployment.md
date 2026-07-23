# Deploy

## Build de produção

```bash
npm run build
npm run start
```

## Variáveis de ambiente obrigatórias em produção

- `NEXT_PUBLIC_SITE_URL`
- `WORDPRESS_API_URL`
- `WORDPRESS_API_TIMEOUT` (opcional, padrão 10000ms)
- `REVALIDATE_SECRET`
- `CSP_EXTRA_IMG_SRC` / `CSP_EXTRA_CONNECT_SRC` (opcional, se o WordPress servir mídia de outro domínio)

Configure-as no provedor de hospedagem (Vercel, servidor Node próprio, container, etc.) antes do primeiro deploy — `src/config/env.ts` falha o build/start caso alguma variável obrigatória esteja ausente ou inválida.

## Checklist antes de subir para produção

1. `npm run lint` sem erros.
2. `npm run typecheck` sem erros.
3. `npm run build` concluído com sucesso.
4. `.env.local` configurado no ambiente de produção (nunca versionado).
5. Webhook de revalidação configurado no WordPress apontando para `/api/revalidate?secret=...`.
6. CSP revisada caso existam domínios externos de imagem/CDN/analytics.

## Recomendações

- Utilize HTTPS em produção (obrigatório para cabeçalhos de segurança fazerem sentido).
- Configure cache de CDN/edge para assets estáticos (`/_next/static`).
- Monitore os logs do endpoint `/api/revalidate` para identificar falhas de sincronização com o WordPress.
