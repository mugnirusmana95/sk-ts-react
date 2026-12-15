import { z } from 'zod'

export const signInSchema = z.object({
  table: z.string().min(1, 'Table is required'),
  title: z.string().min(1, 'Title is required'),
  name: z.string().min(1, 'Name is required'),
  phone: z.object({
    phoneCode: z.string().min(1, 'Phone code is required'),
    phoneNumber: z.string().min(10, 'Phone number minimum 10 characters'),
  }),
})

export type TSignInInput = z.input<typeof signInSchema>
export type TSignInSchema = z.output<typeof signInSchema>