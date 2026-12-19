import { z } from 'zod'

export const favoriteFilterSchema = z.object({
  page: z.number().optional().nullable(),
  limit: z.number().optional().nullable(),
  search: z.string().optional().nullable(),
  startPrice: z.number().optional().nullable(),
  endPrice: z.number().optional().nullable(),
  hasDiscount: z.boolean().optional().nullable(),
  categories: z.array(z.string().optional().nullable()),
  favoriteDate: z
    .array(z.string().optional().nullable())
    .optional()
    .nullable()
    .refine(
      (val) => {
        if (!val || val.length === 0) return true
        const filledCount = val.filter((v) => Boolean(v && v.trim() !== '')).length
        return filledCount === 0 || filledCount === 2
      },
      { message: 'Tanggal favorite wajib diisi keduanya' }
    ),
  sort: z.string().optional().nullable()
})

export type TFavoriteFilterSchema = z.infer<typeof favoriteFilterSchema>