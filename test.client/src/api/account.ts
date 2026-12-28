import axios from "axios";
import * as z from "zod";
import { accountSchema, type Account } from "@/schemas/account";

const api = axios.create({
    baseURL: `/api/users`
});

export async function getUsers(): Promise<Account[]> {
    const response = await api.get("");
    return z.array(accountSchema).parse(response.data);
}