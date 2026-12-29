import { createFileRoute, redirect } from '@tanstack/react-router';
import { useSuspenseQuery } from "@tanstack/react-query";
import * as z from "zod";

import { usersQueryOptions } from '@/queries/account';
import { type Account } from "@/schemas/account";
import { AccountForm } from '@/components/account/account-form';


export const Route = createFileRoute('/_authenticated/account')({
    validateSearch: z.object({ id: z.string().optional() }),
    beforeLoad: ({ context, search }) => {
        const { id, roles } = context.currentUser;
        if (search.id && search.id !== id && !roles.includes("Admin")) {
            throw redirect({ to: "/account" });
        }
    },
    component: AccountPage
})


function AccountPage() {
    const { id } = Route.useSearch();
    const { currentUser } = Route.useRouteContext();

    if (!id || id === currentUser.id) {
        return <AccountDetails account={currentUser} />;
    }

    return <OtherAccount id={id} />
}

function OtherAccount({ id }: { id: string }) {
    const { data: users } = useSuspenseQuery(usersQueryOptions);
    const account = users.find((user: Account) => user.id === id);

    if (!account) return <p>Account not found.</p>;

    return <AccountDetails account={account}/>
}

function AccountDetails({ account }: { account: Account }) {
    return(
        <AccountForm key={account.id} account={account} />
    );
}
