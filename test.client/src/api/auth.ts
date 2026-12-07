import axios from 'axios';
import { userSchema, type LoginInput, type RegisterInput, type User } from '../schemas/auth';
import { apiErrorSchema } from '../schemas/error';

const api = axios.create({
    baseURL: `/api/auth`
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

export async function getCurrentUser(): Promise<User | null> {
    try {
        const response = await api.get('/manage/info');
        return userSchema.parse(response.data);
    } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
            return null;
        } 
        throw err;
    }
}

export async function logout(): Promise<void> {
    await api.post('/account/logout', null, {
        baseURL: '/api'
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