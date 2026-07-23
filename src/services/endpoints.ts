/**
 * Centraliza todos os endpoints da REST API do WordPress.
 * Nenhum componente deve montar URLs de API manualmente.
 */
export const WORDPRESS_ENDPOINTS = {
  posts: "/posts",
  post: (slug: string) => `/posts?slug=${encodeURIComponent(slug)}`,
  pages: "/pages",
  page: (slug: string) => `/pages?slug=${encodeURIComponent(slug)}`,
  media: (id: number) => `/media/${id}`,
  categories: "/categories",
} as const;
