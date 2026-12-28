import * as z from "zod";

export const accountSchema = z.object({
    id: z.string(),
    email: z.email().nullable(),
    userName: z.string(),
    fullName: z.string(),
    roles: z.array(z.string()).nullable(),
})

export const updateAccountSchema = z.object({
    email: z.email(),
    fullName: z.string().trim().min(1, "Fullname is required."),
    userName: z.string().regex(/^[a-zA-Z0-9._-]*$/, "No spaces or special characters.").min(1, "Username is required."),
});

export type UpdateAccount = z.infer<typeof updateAccountSchema>;
export type Account = z.infer<typeof accountSchema>;