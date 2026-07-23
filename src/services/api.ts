import axios, { AxiosError, type AxiosInstance } from "axios";

/**
 * Instância central do Axios.
 *
 * Nunca chame `axios` diretamente dentro de componentes ou hooks.
 * Toda comunicação HTTP deve passar por um service dedicado
 * (ex: services/wordpress.ts) que utiliza esta instância.
 */
function createApiClient(baseURL: string, timeout: number): AxiosInstance {
  const instance = axios.create({
    baseURL,
    timeout,
    headers: {
      Accept: "application/json",
    },
  });

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (process.env.NODE_ENV !== "production") {
        console.error(
          `[api] ${error.config?.method?.toUpperCase()} ${error.config?.url} -> ${error.response?.status ?? "network error"}`,
        );
      }
      return Promise.reject(error);
    },
  );

  return instance;
}

export const wordpressApi = createApiClient(
  process.env.WORDPRESS_API_URL ?? "",
  Number(process.env.WORDPRESS_API_TIMEOUT ?? 10000),
);

export { createApiClient };
