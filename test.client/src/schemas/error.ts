import * as z from 'zod';

// error structure
export const apiErrorSchema = z.object({
    errors: z.record(z.string(), z.array(z.string())),
});

export type ApiError = z.infer<typeof apiErrorSchema>;