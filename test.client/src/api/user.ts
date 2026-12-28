import axios from "axios";
import * as z from "zod";
import { accountSchema, type Account } from "@/schemas/user";

const api = axios.create({
    baseURL: `/api/users`
});

export async function getUsers(): Promise<Account[] | null> {
    const response = await api.get("");
    return z.array(accountSchema).parse(response.data);
}