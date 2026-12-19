import { z } from 'zod';

export const BUDGET_RANGES = [
  'Under $1,500',
  '$1,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
  'Ongoing monthly retainer',
  'Not sure yet',
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  company: z.string().trim().max(120, 'Company name is too long.').optional().default(''),
  country: z.string().trim().max(80, 'Country name is too long.').optional().default(''),
  timezone: z.string().trim().max(80).optional().default(''),
  service: z.string().trim().max(100).optional().default(''),
  budgetRange: z.string().trim().max(80).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a few details about your project (at least 10 characters).')
    .max(3000, 'Message must be 3,000 characters or fewer.'),
  // Honeypot field — must stay empty for real users
  website: z.string().optional().default(''),
});

export type ContactPayload = z.infer<typeof contactSchema>;
