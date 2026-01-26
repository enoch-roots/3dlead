import { z } from 'zod'

// Zod schema for private demo sign-up validation
export const privateDemoSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  timezone: z.string().optional(),
  notes: z.string().optional(),
})

export type PrivateDemoFormData = z.infer<typeof privateDemoSchema>

export interface PrivateDemoSubmissionResponse {
  success: boolean
  message: string
  contactId?: string
}
