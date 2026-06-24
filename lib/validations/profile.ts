import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Ingresa tu nombre completo."),
  phone: z
    .string()
    .trim()
    .max(30, "El teléfono es demasiado largo.")
    .optional(),
  avatarUrl: z
    .string()
    .trim()
    .url("Ingresa una URL válida.")
    .optional()
    .or(z.literal("")),
});

export type ProfileInput = z.infer<typeof profileSchema>;
