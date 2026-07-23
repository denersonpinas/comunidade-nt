# Estrutura de pastas

```
comunidade-nt/
├── .env.example
├── .eslintrc / eslint.config.mjs
├── .gitignore
├── .husky/
│   └── pre-commit
├── .prettierrc
├── .prettierignore
├── docs/
│   ├── architecture.md
│   ├── components.md
│   ├── conventions.md
│   ├── deployment.md
│   ├── folder-structure.md
│   ├── security.md
│   ├── seo.md
│   ├── services.md
│   ├── styles.md
│   └── wordpress.md
├── next.config.ts
├── package.json
├── public/
│   └── robots.txt
├── README.md
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── revalidate/route.ts
│   │   ├── globals.scss
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── common/
│   │   │   └── Container/
│   │   ├── sections/
│   │   │   └── Hero/
│   │   └── ui/
│   │       └── Button/
│   ├── config/
│   │   ├── env.ts
│   │   └── site.ts
│   ├── constants/
│   │   └── routes.ts
│   ├── hooks/
│   │   └── useContactForm.ts
│   ├── lib/
│   │   ├── metadata.ts
│   │   └── sanitize.ts
│   ├── middleware.ts
│   ├── providers/
│   │   └── AppProviders.tsx
│   ├── services/
│   │   ├── api.ts
│   │   ├── endpoints.ts
│   │   └── wordpress.ts
│   ├── styles/
│   │   ├── abstracts/
│   │   ├── base/
│   │   ├── components/
│   │   ├── layout/
│   │   └── pages/
│   ├── types/
│   │   └── wordpress.ts
│   └── utils/
│       └── formatDate.ts
└── tsconfig.json
```

Cada pasta tem responsabilidade única — veja [`docs/architecture.md`](architecture.md) para o racional de cada camada.
