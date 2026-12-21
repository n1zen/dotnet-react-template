import { Outlet, createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import axios from 'axios';

import { getErrorMessage, logout } from '../api/auth';
import { currentUserQueryOptions } from '@/queries/auth';
import { useQueryClient } from '@tanstack/react-query';

export const Route = createFileRoute('/_authenticated')({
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
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const queryClient = useQueryClient();
    
    const handleLogout = async () => {
        setIsLoading(true);
        setError('');

        try {
            await logout();
            queryClient.removeQueries();
            await navigate({ to: '/login' });
        } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                queryClient.removeQueries();
                await navigate({ to: '/login' });
                return;
            }
            setError(getErrorMessage(err));
        } finally {
            setIsLoading(false);
        }
    }

    return(
        <div>
            <div>
                <p>{currentUser.email}</p>
                <button type='button' onClick={handleLogout} disabled={isLoading}>
                    {isLoading ? 'Logging out...' : 'Log out'}
                </button>
            </div>
            {error && <p role='alert'>{error}</p>}
            <Outlet />
        </div>
    );
}