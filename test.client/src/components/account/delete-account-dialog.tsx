import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";

import { deleteUser } from "@/api/account";
import { getErrorMessage } from "@/api/auth";
import { currentUserQueryOptions } from "@/queries/auth";
import { type DeleteAccDialogProps } from "@/schemas/props";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader, AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Spinner } from "../ui/spinner";

export function DeleteAccDialog({ account, open, onOpenChange }: DeleteAccDialogProps) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { data: currentUser } = useQuery(currentUserQueryOptions);

    const mutation = useMutation({
        mutationFn: () => deleteUser(account.id),
        onSuccess: async () => {
            if (currentUser?.id === account.id) {
                queryClient.removeQueries();
                await navigate({ to: "/login" });
                return;
            }
            onOpenChange(false);
            await navigate({ to: "/accounts" });
            await queryClient.invalidateQueries({ queryKey: ["users"] });
        }
    });

    const handleOpenChange = (next: boolean) => {
        if (!next) mutation.reset();
        onOpenChange(next);
    };

    return (
        <AlertDialog open={open} onOpenChange={handleOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete account</AlertDialogTitle>
                    <AlertDialogDescription>
                        This permanently deletes {account.fullName}'s account.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                {mutation.error && <p role="alert">{getErrorMessage(mutation.error)}</p>}
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        variant="destructive"
                        onClick={() => mutation.mutate()}
                        disabled={mutation.isPending}
                    >
                        {mutation.isPending && <Spinner />}
                        {mutation.isPending ? "Deleting..." : "Delete"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}