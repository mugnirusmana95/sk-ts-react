import { z } from 'zod'

export const allMenuFilterSchema = z.object({
  page: z.number().optional().nullable(),
  limit: z.number().optional().nullable(),
  search: z.string().optional().nullable(),
  startPrice: z.number().optional().nullable(),
  endPrice: z.number().optional().nullable(),
  hasDiscount: z.boolean().optional().nullable(),
  categories: z.array(
    z.string().optional().nullable()
  ),
  sort: z.string().optional().nullable()
})

export type TAllMenuFilterSchema = z.infer<typeof allMenuFilterSchema>
