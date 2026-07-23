import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Middleware global de segurança.
 *
 * Responsável por injetar cabeçalhos de segurança em todas as respostas.
 * Preparado para receber futuras regras (autenticação, geolocalização,
 * feature flags, redirecionamentos do WordPress, etc.) sem precisar
 * reestruturar o projeto.
 */

const EXTRA_IMG_SRC = process.env.CSP_EXTRA_IMG_SRC?.split(" ").filter(Boolean) ?? [];
const EXTRA_CONNECT_SRC = process.env.CSP_EXTRA_CONNECT_SRC?.split(" ").filter(Boolean) ?? [];

function buildCsp(): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "https:", ...EXTRA_IMG_SRC],
    "font-src": ["'self'", "data:"],
    "connect-src": ["'self'", ...EXTRA_CONNECT_SRC],
    "frame-ancestors": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
  };

  return Object.entries(directives)
    .map(([key, values]) => `${key} ${values.join(" ")}`)
    .join("; ");
}

export function middleware(_request: NextRequest) {
  const response = NextResponse.next();

  response.headers.set("Content-Security-Policy", buildCsp());
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  return response;
}

export const config = {
  matcher: [
    /*
     * Aplica o middleware em todas as rotas, exceto:
     * - arquivos estáticos do Next (_next/static, _next/image)
     * - favicon.ico
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
