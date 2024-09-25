import { z } from 'zod'

export const FormSchema = z.object({
  username: z.string().min(2, 'Username is required').max(20, 'Username is too long'),
  email: z.string().email(),
  message: z.string().min(10, 'Message is required'),
})