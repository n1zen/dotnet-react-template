import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "@/components/data-table/data-table-features";
import { type Account } from "@/schemas/account";
import { AccountActions } from "@/components/account/account-actions";

const columnHelper = createColumnHelper<DataTableFeatures, Account>();

export const columns = columnHelper.columns([
    columnHelper.accessor("email", {
        header: "Email",
        cell: (info) => info.getValue() ?? "-",
    }),
    columnHelper.accessor("fullName", {
        header: "Fullname",
    }),
    columnHelper.accessor("userName", {
        header: "Username",
    }),
    columnHelper.accessor("roles", {
        header: "Roles",
        cell: (info) => info.getValue()?.join(", ") ?? "-",
    }),
    columnHelper.display({
        header: "Actions",
        id: "actions",
        cell: (info) => <AccountActions account={info.row.original} />
    })
]);