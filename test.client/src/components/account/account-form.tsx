import { useForm } from "@tanstack/react-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";

import { updateUser } from "@/api/account";
import { getErrorMessage } from "@/api/auth";
import { updateAccountSchema, type Account, type UpdateAccount } from "@/schemas/account";
import { Button } from "@/components/ui/button";
import { 
    Field,
    FieldError,
    FieldGroup,
    FieldLabel
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "../ui/spinner";

const fields = [
    { name: "fullName", label: "Fullname" },
    { name: "userName", label: "Username" },
    { name: "email", label: "Email" },
] as const;

export function AccountForm(
    { account }: { account: Account }
) {
    const queryClient = useQueryClient();
    const router = useRouter();

    const mutation = useMutation({
        mutationFn: (data: UpdateAccount) => updateUser(account.id, data),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["user"] });
            await queryClient.invalidateQueries({ queryKey: ["users"] });
            await router.invalidate();
        }
    });

    const form = useForm({
        defaultValues: {
            fullName: account.fullName,
            userName: account.userName,
            email: account.email ?? ""
        },
        validators: { onSubmit: updateAccountSchema },
        onSubmit: ({ value }) => mutation.mutate(value)
    });

    return (
        <form noValidate onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
        }}>
            <FieldGroup>
                {mutation.error && <FieldError>{getErrorMessage(mutation.error)}</FieldError>}
                {fields.map(({ name, label }) => (
                    <form.Field key={name} name={name}>
                        {(field) => (
                            <Field>
                                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                                {(name === "email") ? (
                                <Input
                                    id={name}
                                    type="email"
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                />
                                ) : (
                                <Input
                                    id={name}
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                />
                                )}
                                <FieldError errors={field.state.meta.errors} />
                            </Field>
                        )}
                    </form.Field>
                ))}
                <Button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending && <Spinner />}
                    {mutation.isPending ? "Saving..." : "Save changes"}
                </Button>
                {mutation.isSuccess && <p role="status">Saved.</p>}
            </FieldGroup>
        </form>
    );
}