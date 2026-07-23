import { wordpressApi } from "./api";
import { WORDPRESS_ENDPOINTS } from "./endpoints";
import type {
  WordPressCategory,
  WordPressMedia,
  WordPressPage,
  WordPressPost,
} from "@/types/wordpress";

/**
 * Camada de acesso ao WordPress Headless.
 * Componentes e páginas devem consumir apenas estas funções,
 * nunca a instância do Axios diretamente.
 */

const DEFAULT_REVALIDATE_SECONDS = 60;

export async function getPosts(params?: {
  page?: number;
  perPage?: number;
}): Promise<WordPressPost[]> {
  const { data } = await wordpressApi.get<WordPressPost[]>(WORDPRESS_ENDPOINTS.posts, {
    params: { page: params?.page ?? 1, per_page: params?.perPage ?? 10 },
    headers: { "Next-Revalidate": String(DEFAULT_REVALIDATE_SECONDS) },
  });
  return data;
}

export async function getPostBySlug(slug: string): Promise<WordPressPost | null> {
  const { data } = await wordpressApi.get<WordPressPost[]>(WORDPRESS_ENDPOINTS.post(slug));
  return data[0] ?? null;
}

export async function getPageBySlug(slug: string): Promise<WordPressPage | null> {
  const { data } = await wordpressApi.get<WordPressPage[]>(WORDPRESS_ENDPOINTS.page(slug));
  return data[0] ?? null;
}

export async function getMediaById(id: number): Promise<WordPressMedia | null> {
  if (!id) return null;
  const { data } = await wordpressApi.get<WordPressMedia>(WORDPRESS_ENDPOINTS.media(id));
  return data;
}

export async function getCategories(): Promise<WordPressCategory[]> {
  const { data } = await wordpressApi.get<WordPressCategory[]>(WORDPRESS_ENDPOINTS.categories);
  return data;
}
