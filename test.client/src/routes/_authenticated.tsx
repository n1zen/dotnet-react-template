import { Outlet, createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import axios from "axios";

import { getErrorMessage, logout } from '../api/auth';
import { currentUserQueryOptions } from '@/queries/auth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/sidebar/app-sidebar';
import { ThemeToggle } from '@/components/theme/theme-toggle';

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
        <SidebarProvider>
            <AppSidebar 
                user={currentUser}
                onLogout={handleLogout}
                isLoggingOut={logoutMutation.isPending}
            />
            <SidebarInset>
                <header className="flex items-center gap-2 border-b p-2">
                    <SidebarTrigger />
                    <div className="ml-auto">
                        <ThemeToggle />
                    </div>
                </header>
                <div className="mx-auto w-full max-w-3xl p-4">
                    {logoutMutation.error && <p role="alert">{getErrorMessage(logoutMutation.error)}</p>}
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}