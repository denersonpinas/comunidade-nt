"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

/**
 * Exemplo de hook de formulário usando React Hook Form + Zod.
 * Demonstra o padrão a ser seguido para novos formulários do site.
 */
export const contactFormSchema = z.object({
  name: z.string().min(2, "Informe seu nome completo."),
  email: z.string().email("E-mail inválido."),
  message: z.string().min(10, "A mensagem deve ter ao menos 10 caracteres."),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export function useContactForm() {
  return useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
}
