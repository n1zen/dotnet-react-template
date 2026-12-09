import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import {
    Card, 
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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

    const handleLogIn = async () => {
        await navigate({ to: '/login' })
    }
    return (
        <div className='flex items-center justify-center my-16'>
            <Card className='w-full max-w-sm'>
                <CardHeader>
                    <CardTitle>Register an account</CardTitle>
                    <CardDescription>
                        Enter your email and password to create an account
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
                                <Label htmlFor='password'>Password</Label>
                                <Input
                                    id='password'
                                    type='password'
                                    autoComplete='new-password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                / >
                            </div>
                            <div className='grid gap-2'>
                                <Label htmlFor='confirmPassword'>Confirm Password</Label>
                                <Input
                                    id='confirmPassword'
                                    type='password'
                                    autoComplete='new-password'
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                / >
                            </div>
                        </div>
                        {error && <p role='alert'>{error}</p>}    
                    </CardContent>
                    <CardFooter className='flex flex-col mt-4'>
                        <Button type='submit' className='w-full' disabled={isSubmitting}>
                            {isSubmitting ? 'Signing you up...' : 'Sign Up'}
                        </Button>
                        <Button variant='link' onClick={handleLogIn}>Already have an account?</Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}