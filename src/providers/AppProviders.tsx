"use client";

import type { ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Ponto único de composição de providers de contexto (client-side).
 * Adicione aqui novos providers (tema, autenticação, i18n, etc.)
 * conforme o projeto crescer, mantendo o layout raiz limpo.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <>{children}</>;
}
