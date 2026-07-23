export const ROUTES = {
  home: "/",
  about: "/sobre",
  contact: "/contato",
} as const;

export type RouteKey = keyof typeof ROUTES;
