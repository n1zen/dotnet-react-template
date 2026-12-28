import * as z from 'zod';

// password rules
const passwordSchema = z
    .string()
    .min(6, 'Password must be at least 6 characters.')
    .refine((val) => /[A-Z]/.test(val), 'Must contain an uppercase letter.')
    .refine((val) => /[a-z]/.test(val), 'Must contain a lowercase letter.')
    .refine((val) => /[0-9]/.test(val), 'Must contain a number.')
    .refine((val) => /[^a-zA-Z0-9]/.test(val), 'Must contain a special character.');

// login structure and schema
export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, 'Password is required.')
});

// register structure and schema
export const registerSchema = z.object({
    email: z.email(),
    userName: z.string().regex(/^[a-zA-Z0-9._-]+$/, "No spaces or special characters."),
    fullName: z.string(),
    password: passwordSchema,
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
});

// current user structure and schema
export const userSchema = z.object({
    email: z.email(),
    id: z.string(),
    userName: z.string(),
    fullName: z.string(),
    roles: z.array(z.string())
});

export type LoginInput = z.infer<typeof loginSchema>;

export type RegisterInput = z.infer<typeof registerSchema>;

export type User = z.infer<typeof userSchema>;