import { z } from "zod";

/**
 * Validação das variáveis de ambiente usando Zod.
 * Falha rápido (fail-fast) caso alguma variável obrigatória esteja ausente.
 */
const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  WORDPRESS_API_URL: z.string().url(),
  WORDPRESS_API_TIMEOUT: z.coerce.number().positive().default(10000),
  REVALIDATE_SECRET: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    WORDPRESS_API_URL: process.env.WORDPRESS_API_URL,
    WORDPRESS_API_TIMEOUT: process.env.WORDPRESS_API_TIMEOUT,
    REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
  });

  if (!parsed.success) {
    console.error("Variáveis de ambiente inválidas:", parsed.error.flatten().fieldErrors);
    throw new Error("Configuração de ambiente inválida. Verifique o arquivo .env.local.");
  }

  return parsed.data;
}

export const env = loadEnv();
