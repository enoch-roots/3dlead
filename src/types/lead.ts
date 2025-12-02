import { z } from 'zod'

// Zod schema for lead validation
export const leadSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  company: z.string().optional(),
  message: z.string().optional(),
})

export type LeadFormData = z.infer<typeof leadSchema>

export interface LeadSubmissionResponse {
  success: boolean
  message: string
  contactId?: string
}

