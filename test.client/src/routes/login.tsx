import { createFileRoute, Link, redirect, useNavigate } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldDescription,
    FieldError
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { login, getErrorMessage } from '../api/auth';
import { loginSchema } from '../schemas/auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { currentUserQueryOptions } from '@/queries/auth';
import { Spinner } from '@/components/ui/spinner';
import { HugeiconsIcon } from '@hugeicons/react';
import { UserGroup02Icon } from '@hugeicons/core-free-icons';

export const Route = createFileRoute('/login')({
    component: LoginPage,
    // redirect user to homepage if already logged in
    beforeLoad: async ({ context }) => {
        const currentUser = await context.queryClient.query(currentUserQueryOptions);
        if (currentUser) throw redirect({ to: "/" });
    }
});

function LoginPage() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    // calls Login user API
    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: async () => {
            queryClient.removeQueries();
            await navigate({ to: "/" });
        },
    });

    // Login form submission and validations
    const form = useForm({
        defaultValues: {
            email: "",
            password: ""
        },
        validators: {
            onSubmit: loginSchema
        },
        onSubmit: ({ value }) => {
            loginMutation.mutate(value);
        }
    });

    return(
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <a href="#" className="flex items-center gap-2 self-center font-medium">
                    <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <HugeiconsIcon icon={UserGroup02Icon} className="size-4"/>
                    </div>
                    Acme Inc.
                </a>
                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader className="text-center">
                            <CardTitle className="text-xl">Welcome back</CardTitle>
                            <CardDescription>
                                Login to your account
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
                                    {loginMutation.error && <FieldError>{getErrorMessage(loginMutation.error)}</FieldError>}
                                    <form.Field
                                        name="email"
                                        children={(field) => {
                                            const isInvalid = 
                                                field.state.meta.isTouched && !field.state.meta.isValid;
                                            return (
                                                <Field>
                                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                                    <Input
                                                        id={field.name}
                                                        type="email"
                                                        value={field.state.value}
                                                        onBlur={field.handleBlur}
                                                        onChange={(e) => field.handleChange(e.target.value)}
                                                        aria-invalid={isInvalid}
                                                        placeholder="example@example.com"
                                                        autoComplete={field.name}
                                                    />
                                                    {isInvalid && (
                                                        <FieldError errors={field.state.meta.errors} />
                                                    )}
                                                </Field>   
                                            );
                                        }}
                                    />
                                    <form.Field
                                        name="password"
                                        children={(field) => {
                                            const isInvalid = 
                                                field.state.meta.isTouched && !field.state.meta.isValid;
                                            return (
                                                <Field>
                                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                                    <Input
                                                        id={field.name}
                                                        type="password"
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
                                            );
                                        }}
                                    />
                                    <Field>
                                        <Button type="submit" form="login-form" disabled={loginMutation.isPending}>
                                            {loginMutation.isPending && (<Spinner />)}
                                            {loginMutation.isPending ? "Logging in..." : "Login"}
                                        </Button>
                                        <FieldDescription className="text-center">
                                            Don&apos;t have an account? <Link to="/register">Sign up</Link>
                                        </FieldDescription>
                                    </Field>
                                </FieldGroup>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}