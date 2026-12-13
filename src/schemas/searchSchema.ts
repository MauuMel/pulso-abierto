import { z } from 'zod';

export const searchSchema = z.object({
  searchText: z.string().trim().refine((value) => value.length === 0 || value.length >= 2, 'Ingresá al menos 2 caracteres o dejá el campo vacío para ver todas.'),
  filter: z.enum(['all', 'favorites'], { error: 'Seleccioná un filtro válido.' }),
});
export type SearchFormValues = z.infer<typeof searchSchema>;
