import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';

import { register, getErrorMessage } from '../api/auth';
import { registerSchema } from '../schemas/auth';

export const Route = createFileRoute('/register')({
    component: RegisterPage,
});

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

function RegisterPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit: SubmitHandler = async (e) => {
        e.preventDefault();
        setError('');

        const result = registerSchema.safeParse({
            email,
            password,
            confirmPassword
        });

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        setIsSubmitting(true);
        try {
            await register(result.data);
            await navigate({ to: '/login' });
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsSubmitting(false);
        }
    }
    return (
        <form onSubmit={handleSubmit} noValidate>
            <h1>Register</h1>

            <label htmlFor='email'>Email</label>
            <input
                id='email'
                type='email'
                autoComplete='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor='password'>Password</label>
            <input
                id='password'
                type='password'
                autoComplete='new-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <label htmlFor='confirmPassword'>Confirm Password</label>
            <input
                id='confirmPassword'
                type='password'
                autoComplete='new-password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && <p role='alert'>{error}</p>}

            <button type='submit' disabled={isSubmitting}>
                {isSubmitting ? 'Registering...' : 'Register'}
            </button>
        </form>
    );
}