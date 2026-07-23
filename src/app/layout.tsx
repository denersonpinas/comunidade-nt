import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/providers/AppProviders";
import { buildMetadata } from "@/lib/metadata";
import "./globals.scss";

export const metadata: Metadata = buildMetadata({
  title: "Início",
  description: "Site institucional da Comunidade Novo Tempo.",
  path: "/",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
