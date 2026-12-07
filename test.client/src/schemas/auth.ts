import * as z from 'zod';

const passwordSchema = z
    .string()
    .min(6, 'Password must be at least 6 characters.')
    .refine((val) => /[A-Z]/.test(val), 'Must contain an uppercase letter.')
    .refine((val) => /[a-z]/.test(val), 'Must contain a lowercase letter.')
    .refine((val) => /[0-9]/.test(val), 'Must contain a number.')
    .refine((val) => /[^a-zA-Z0-9]/.test(val), 'Must contain a special character.');

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, 'Password is required.')
});

export const registerSchema = z.object({
    email: z.email(),
    password: passwordSchema,
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
});

export const userSchema = z.object({
    email: z.email(),
    isEmailConfirmed: z.boolean()
});

export const apiErrorSchema = z.record(z.string(), z.array(z.string()));

export type LoginInput = z.infer<typeof loginSchema>;

export type RegisterInput = z.infer<typeof registerSchema>;

export type ApiError = z.infer<typeof apiErrorSchema>;

export type User = z.infer<typeof userSchema>;