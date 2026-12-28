import { createFileRoute } from '@tanstack/react-router';

import { usersQueryOptions } from '@/queries/account';
import { useSuspenseQuery } from '@tanstack/react-query';
import { DataTable } from '@/components/data-table/data-table';
import { columns } from '@/components/account/columns';

export const Route = createFileRoute('/_authenticated/accounts')({
    
    // Load accounts
    loader: async ({ context }) => {
        await context.queryClient.query({ ...usersQueryOptions });
    },
    component: AccountsPage
});



function AccountsPage() {

    const { data: users } = useSuspenseQuery(usersQueryOptions);
    
    return (
        <div>
            <h1 id="tableLabel">Accounts</h1>
            <p>This component demonstrates fetching data from the server.</p>
            <DataTable columns={columns} data={users}/>
        </div>
    );
}