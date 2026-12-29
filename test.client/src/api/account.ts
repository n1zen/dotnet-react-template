import axios from "axios";
import * as z from "zod";
import { accountSchema, type Account, type UpdateAccount } from "@/schemas/account";

const api = axios.create({
    baseURL: `/api/users`
});

export async function getUsers(): Promise<Account[]> {
    const response = await api.get("");
    return z.array(accountSchema).parse(response.data);
}

export async function updateUser(id: string, data: UpdateAccount): Promise<void> {
    await api.put(`/${id}`, data);
} 

export async function deleteUser(id: string): Promise<void> {
    await api.delete(`/${id}`);
}