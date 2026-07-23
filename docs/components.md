# Componentes

## Padrão de pasta

Todo componente vive em sua própria pasta e contém exatamente 4 arquivos:

```
Component/
  Component.tsx           # implementação
  Component.module.scss   # estilos (CSS Modules)
  Component.types.ts      # props e tipos
  index.ts                # reexport público
```

Isso garante:

- Import único e estável: `import { Button } from "@/components/ui/Button"`.
- Estilos sempre escopados (sem vazamento de classes globais).
- Tipos de props isolados e reutilizáveis por outros componentes/testes.

## Categorias

- **`components/ui`** — elementos de interface genéricos e sem regra de negócio (Button, Input, Badge...). Devem ser altamente reutilizáveis.
- **`components/common`** — componentes estruturais/utilitários (Container, Grid, Section...).
- **`components/sections`** — blocos de página compostos, geralmente ligados a conteúdo (Hero, Footer, PostCard...). Podem consumir `services` (via Server Components) ou receber dados via props.

## Exemplos incluídos

- `components/ui/Button` — botão com variantes (`primary`, `secondary`, `ghost`).
- `components/common/Container` — largura máxima + padding lateral responsivo.
- `components/sections/Hero` — seção de destaque com título, subtítulo e CTA.

## Convenções de implementação

- Prefira Server Components por padrão; use `"use client"` apenas quando houver estado, efeitos ou eventos do browser.
- Use `clsx` para composição condicional de classes.
- Nunca faça fetch de dados dentro de `components/ui`; isso é responsabilidade de `app/**/page.tsx` ou `components/sections`.
