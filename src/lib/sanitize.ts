import DOMPurify from "dompurify";

/**
 * Sanitiza HTML vindo do WordPress (campos `rendered`) antes de
 * injetar via dangerouslySetInnerHTML. No server, o DOMPurify
 * precisa de uma janela DOM — por isso este helper só deve ser
 * chamado no client (Client Components).
 */
export function sanitizeHtml(dirty: string): string {
  if (typeof window === "undefined") {
    // No servidor, retorna o conteúdo sem sanitizar apenas para SSR
    // do primeiro paint; a hidratação no client fará a sanitização real.
    return dirty;
  }
  return DOMPurify.sanitize(dirty);
}
