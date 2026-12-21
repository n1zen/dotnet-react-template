import { Outlet, createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import axios from "axios";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { getErrorMessage, logout } from '../api/auth';
import { currentUserQueryOptions } from '@/queries/auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Separator } from '@base-ui/react/separator';

export const Route = createFileRoute('/_authenticated')({

    // checks if the current user is logged in
    beforeLoad: async ({ context }) => {
        const currentUser = await context.queryClient.query(currentUserQueryOptions);
        if (!currentUser) {
            context.queryClient.removeQueries();
            throw redirect({ to: "/login" });
        }
        return { currentUser };
    },
    component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
    const navigate = useNavigate();
    const { currentUser } = Route.useRouteContext();
    const queryClient = useQueryClient();

    const leaveSession = async () => {
        queryClient.removeQueries();
        await navigate({ to: "/login" });
    }

    // logs out the user
    const logoutMutation = useMutation({
        mutationFn: logout,
        onSuccess: leaveSession,
        onError: (error) => {
            if(axios.isAxiosError(error) && error.response?.status === 401)
                leaveSession();
        }
    });
    
    const handleLogout = () => {
        logoutMutation.mutate();
    }

    // return authenticated root page
    return(
        <div className="mx-auto max-w-3xl">
            <header className="flex items-center justify-between py-2">
                <p>{currentUser.email}</p>
                <Button type='button' size="sm" onClick={handleLogout} disabled={logoutMutation.isPending}>
                    {logoutMutation.isPending && <Spinner />}
                    {logoutMutation.isPending ? 'Logging out...' : 'Log out'}
                </Button>
            </header>
            <Separator />
            {logoutMutation.error && <p role='alert'>{getErrorMessage(logoutMutation.error)}</p>}
            <main className="py-2">
                <Outlet />
            </main>
        </div>
    );
}