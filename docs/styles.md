# Estilos (SCSS)

O projeto **não usa Tailwind**. Toda estilização é feita com Sass e CSS Modules.

## Arquitetura (`src/styles`)

```
styles/
  abstracts/   # variáveis, mixins e funções (não geram CSS sozinhos)
  base/        # reset e tipografia globais
  layout/      # estruturas globais (header, footer, grid de página)
  components/  # overrides globais raros (a maioria usa CSS Modules)
  pages/       # estilos globais específicos de página (uso moderado)
```

`abstracts/_index.scss` reexporta `variables`, `mixins` e `functions`, permitindo:

```scss
@use "../../../styles/abstracts" as *;

.button {
  padding: $spacing-sm $spacing-md;
  border-radius: $radius-md;
}
```

## CSS Modules

Cada componente tem seu próprio `Component.module.scss`, importado assim:

```tsx
import styles from "./Button.module.scss";
```

Isso garante escopo local automático (sem colisão de nomes de classe).

## globals.scss

`src/app/globals.scss` importa apenas os parciais globais (`base`, `layout`, `components`, `pages`) — nunca estilos de um componente específico.

## Convenções

- Prefira `rem` a `px` para tipografia e espaçamentos (use a função `rem()` de `abstracts/_functions.scss`).
- Cores, espaçamentos e breakpoints sempre via variáveis de `abstracts/_variables.scss` — não use valores mágicos.
- Use o mixin `respond-to($breakpoint)` para media queries (`sm`, `md`, `lg`, `xl`).
