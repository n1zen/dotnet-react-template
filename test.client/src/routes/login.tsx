import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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

    const handleSignUp = async () => {
        await navigate({ to: '/register' })
    }
    return(
        <div className='flex items-center justify-center my-16'>
            <Card className='w-full max-w-sm'>
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email and password below to login to your account
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit} noValidate>    
                <CardContent>
                    <div className='flex flex-col gap-6'>
                        <div className='grid gap-2'>
                            <Label htmlFor='email'>Email</Label>
                            <Input
                                id='email'
                                type='email'
                                autoComplete='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='m@example.com'
                                required
                            / >
                        </div>
                        <div className='grid gap-2'>
                            <div className="flex items-center">
                                <Label htmlFor='password'>Password</Label>
                                <a href='#'
                                    className='ml-auto inline-block text-sm underline-offset-4 hover:underline'
                                >
                                    Forgot your password?
                            </a>
                            </div>
                            <Input
                                id='password'
                                type='password'
                                autoComplete='current-password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            / >
                        </div>
                    </div>
                    {error && <p role='alert'>{error}</p>}    
                </CardContent>
                <CardFooter className='flex flex-col mt-4'>
                    <Button type='submit' className='w-full' disabled={isSubmitting}>
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </Button>
                    <Button variant='link' onClick={handleSignUp}>Don't have an account?</Button>
                </CardFooter>
                </form>
            </Card>
        </div>
    );
}