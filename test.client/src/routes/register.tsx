import { createFileRoute, Link, useNavigate, redirect } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { useForm } from "@tanstack/react-form";

import { Button } from '@/components/ui/button';
import {
    Card, 
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from '@/components/ui/card';
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldDescription,
    FieldError
} from "@/components/ui/field";
import { Input } from '@/components/ui/input';
import { Spinner } from "@/components/ui/spinner";
import { GalleryVerticalEnd } from "lucide-react";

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
            fullName: "",
            userName: "",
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

    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <a href="#" className="flex items-center gap-2 self-center font-medium">
                    <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <GalleryVerticalEnd className="size-4"/>
                    </div>
                    Acme Inc.
                </a>
                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader className="text-center">
                            <CardTitle className="text-xl">Create your account</CardTitle>
                            <CardDescription>
                                Enter your email below to create your account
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
                                        name="fullName"
                                        children={(field) => {
                                            const isInvalid = 
                                                field.state.meta.isTouched && !field.state.meta.isValid;
                                            return (
                                                <Field>
                                                    <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
                                                    <Input
                                                        id={field.name}
                                                        type="text"
                                                        value={field.state.value}
                                                        onBlur={field.handleBlur}
                                                        onChange={(e) => field.handleChange(e.target.value)}
                                                        aria-invalid={isInvalid}
                                                        placeholder="Juan Dela Cruz"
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
                                        name="userName"
                                        children={(field) => {
                                            const isInvalid = 
                                                field.state.meta.isTouched && !field.state.meta.isValid;
                                            return (
                                                <Field>
                                                    <FieldLabel htmlFor="userName">User Name</FieldLabel>
                                                    <Input
                                                        id={field.name}
                                                        type="text"
                                                        value={field.state.value}
                                                        onBlur={field.handleBlur}
                                                        onChange={(e) => field.handleChange(e.target.value)}
                                                        aria-invalid={isInvalid}
                                                        placeholder="JuanDC101"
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
                                    <Field className="grid grid-cols-2 gap-4">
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
                                    </Field>
                                    <FieldDescription>
                                        Must be at least 8 characters long.
                                    </FieldDescription>
                                    <Field>
                                        <Button type="submit" form="register-form" disabled={registerMutation.isPending}>
                                            {registerMutation.isPending && (<Spinner />)}
                                            {registerMutation.isPending ? "Signing up..." : "Create an account"}
                                        </Button>
                                        <FieldDescription className="text-center">
                                            Already have an account? <Link to="/login">Sign in</Link>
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