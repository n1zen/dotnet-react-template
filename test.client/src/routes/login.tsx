import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from '@/components/ui/card';
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { login, getErrorMessage } from '../api/auth';
import { loginSchema } from '../schemas/auth';
import { useQueryClient } from '@tanstack/react-query';

export const Route = createFileRoute('/login')({
    component: LoginPage,
});

function LoginPage() {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const queryClient = useQueryClient();

    const form = useForm({
        defaultValues: {
            email: "",
            password: ""
        },
        validators: {
            onSubmit: loginSchema
        },
        onSubmit: async ({ value }) => {
            setError("");

            try {
                await login(value);
                queryClient.removeQueries();
                await navigate({ to: "/" });
            }
            catch (err) {
                setError(getErrorMessage(err));
            }
        }
    });

    const handleSignUp = async () => {
        await navigate({ to: '/register' })
    };

    return(
        <div className='flex items-center justify-center my-16'>
            <Card className='w-full max-w-sm'>
                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>
                    <CardDescription>
                        Enter your email and password below to login to your account
                    </CardDescription>
                </CardHeader>   
                <CardContent>
                    <form id="login-form" noValidate
                        onSubmit={(e) => {
                            e.preventDefault();
                            form.handleSubmit();
                        }}
                    >
                        <FieldGroup>
                            {error && <FieldError>{error}</FieldError>}
                            <form.Field
                                name="email"
                                children={(field) => {
                                    const isInvalid =
                                        field.state.meta.isTouched && !field.state.meta.isValid;
                                    return (
                                        <Field data-invalid={isInvalid}>
                                            <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                                            <Input
                                                id={field.name}
                                                type="email"
                                                name={field.name}
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(e.target.value)}
                                                aria-invalid={isInvalid}
                                                placeholder="m@example.com"
                                                autoComplete={field.name}
                                            />
                                            {isInvalid && (
                                                <FieldError errors={field.state.meta.errors} />
                                            )}
                                        </Field>
                                    )
                                }}
                            />
                            <form.Field
                                name="password"
                                children={(field) => {
                                    const isInvalid =
                                        field.state.meta.isTouched && !field.state.meta.isValid;
                                    return (
                                        <Field data-invalid={isInvalid}>
                                            <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                                            <Input
                                                id={field.name}
                                                type="password"
                                                name={field.name}
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(e.target.value)}
                                                aria-invalid={isInvalid}
                                                autoComplete="current-password"
                                            />
                                            {isInvalid && (
                                                <FieldError errors={field.state.meta.errors} />
                                            )}
                                        </Field>
                                    )
                                }}
                            />
                        </FieldGroup>
                    </form>
                </CardContent>
                <CardFooter className='flex flex-col mt-4'>
                    <Field orientation="vertical">
                        <form.Subscribe selector={(s) => s.isSubmitting}>
                            {(isSubmitting) => (
                                <Button type="submit" form="login-form" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? "Logging in..." : "Login"}
                                </Button>
                            )}
                        </form.Subscribe>
                        <Button variant="link" onClick={handleSignUp}>
                            Don't have an account?
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    );
}