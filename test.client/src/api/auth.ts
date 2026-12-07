import axios from 'axios';
import { apiErrorSchema, type LoginInput, type RegisterInput } from '../schemas/auth';

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_IURL}/auth`
});

export async function login(data: LoginInput): Promise<void> {
    await api.post('/login', data, {
        params: { useCookies: true },
    });
}

export async function register(data: RegisterInput): Promise<void> {
    await api.post('/register', {
        email: data.email,
        password: data.password
    });
}

export function getErrorMessage(error: unknown): string {
    const fallback = 'Something went wrong. Please try again.';

    if (!axios.isAxiosError(error)) return fallback;

    if (error.response?.status === 401) {
        return 'Invalid email or password.';
    }

    const result = apiErrorSchema.safeParse(error.response?.data);
    if (!result.success) return fallback;

    return Object.values(result.data.errors).flat().join(' ');
}