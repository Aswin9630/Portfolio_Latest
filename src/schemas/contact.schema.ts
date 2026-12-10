import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100, 'Name must be 100 characters or fewer.'),
  email: z.string().trim().min(1, 'Enter your email.').max(254, 'Email must be 254 characters or fewer.').pipe(z.email('Enter a valid email address.')),
  message: z.string().trim().min(1, 'Enter a message.').max(5000, 'Message must be 5,000 characters or fewer.'),
  extraField: z.string().optional(),
})

export type ContactFormValues = z.infer<typeof contactSchema>
