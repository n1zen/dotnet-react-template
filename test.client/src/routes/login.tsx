import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';

import { login, getErrorMessage } from '../api/auth';
import { loginSchema } from '../schemas/auth';

export const Route = createFileRoute('/login')({
    component: LoginPage,
});

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>;

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit: SubmitHandler = async (e) => {
        e.preventDefault();
        setError('');

        const result = loginSchema.safeParse({
            email: email,
            password: password
        });

        if (!result.success) {
            setError(result.error.issues[0].message);
            return
        }

        setIsSubmitting(true);
        try {
            await login(result.data);
            await navigate({ to: '/' });
        }
        catch (err) {
            setError(getErrorMessage(err));
        }
        finally {
            setIsSubmitting(false);
        }
    }
    return(
        <form onSubmit={handleSubmit} noValidate>
            <h1>Login</h1>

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
                autoComplete='current-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p role='alert'>{error}</p>}

            <button type='submit' disabled={isSubmitting}>
                {isSubmitting ? 'Logging in...' : 'Log in'}
            </button>
        </form>
    );
}