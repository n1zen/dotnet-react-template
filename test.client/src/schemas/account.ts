import * as z from "zod";

export const accountSchema = z.object({
    id: z.string(),
    email: z.email().nullable(),
    userName: z.string(),
    fullName: z.string(),
    roles: z.array(z.string()).nullable(),
})

export type Account = z.infer<typeof accountSchema>;