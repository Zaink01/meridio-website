import { z } from 'zod';

/**
 * Buyer Collection Enquiry Validation Schema.
 *
 * Strictly enforces the 5 approved fields from the brief:
 * 1. name (required)
 * 2. email (required, valid email)
 * 3. brandOrWebsite (optional)
 * 4. stage (required: launch | grow | scale)
 * 5. helpNeeded (required free text)
 *
 * Explicitly omits any production-country field.
 */
export const collectionEnquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  brandOrWebsite: z
    .string()
    .trim()
    .max(200, 'Please keep this under 200 characters.')
    .optional()
    .default(''),
  stage: z.enum(['launch', 'grow', 'scale'], {
    errorMap: () => ({ message: 'Please select where your brand is right now.' }),
  }),
  helpNeeded: z
    .string()
    .trim()
    .min(10, 'Please share a brief note about what you would like help with.')
    .max(3000, 'Please keep your note under 3,000 characters.'),
});

export type ValidatedCollectionEnquiry = z.infer<typeof collectionEnquirySchema>;
