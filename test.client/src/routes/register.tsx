import { createFileRoute, useNavigate, redirect } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useForm } from "@tanstack/react-form";

import { Button } from '@/components/ui/button';
import {
    Card, 
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter 
} from '@/components/ui/card';
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError
} from "@/components/ui/field";
import { Input } from '@/components/ui/input';
import { Spinner } from "@/components/ui/spinner";

import { register, getErrorMessage } from '../api/auth';
import { registerSchema } from '../schemas/auth';
import { currentUserQueryOptions } from '@/queries/auth';

// Router
export const Route = createFileRoute('/register')({
    component: RegisterPage,
    // redirect user to homepage if already logged in
    beforeLoad: async ({ context }) => {
        const currentUser = await context.queryClient.query(currentUserQueryOptions);
        if (currentUser) throw redirect({ to: "/" });
    }
});

function RegisterPage() {
    const navigate = useNavigate();
    
    // calls register account API
    const registerMutation = useMutation({
        mutationFn: register,
        onSuccess: async () => {
            await navigate({ to: "/login" });
        }
    }); 

    // Form submission and validation
    const form = useForm({
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: ""
        },
        validators: {
            onSubmit: registerSchema
        },
        onSubmit: ({ value }) => {
            registerMutation.mutate(value);
        }
    });

    // go to login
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
                <CardContent>
                    <form id="register-form" noValidate
                            onSubmit={(e) => {
                                e.preventDefault();
                                form.handleSubmit();
                            }}
                    >
                        <FieldGroup>
                            {registerMutation.error && <FieldError>{getErrorMessage(registerMutation.error)}</FieldError>}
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
                                                autoComplete="email"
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
                                                autoComplete="new-password"
                                            />
                                            {isInvalid && (
                                                <FieldError errors={field.state.meta.errors} />
                                            )}
                                        </Field>
                                    )
                                }}
                            />
                            <form.Field
                                name="confirmPassword"
                                children={(field) => {
                                    const isInvalid = 
                                        field.state.meta.isTouched && !field.state.meta.isValid;
                                    return (
                                        <Field data-invalid={isInvalid}>
                                            <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                                            <Input
                                                id={field.name}
                                                type="password"
                                                name={field.name}
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(e.target.value)}
                                                aria-invalid={isInvalid}
                                                autoComplete="new-password"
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
                <CardFooter className="flex flex-col mt-4">
                    <Field orientation="vertical">
                        <Button type="submit" form="register-form" className="w-full" disabled={registerMutation.isPending} >
                            {registerMutation.isPending && <Spinner />}
                            {registerMutation.isPending ? "Signing you up..." : "Sign Up"}
                        </Button>
                        <Button variant="link" onClick={handleLogIn}>
                            Already have an account?
                        </Button>
                    </Field>
                </CardFooter>
            </Card>
        </div>
    );
}