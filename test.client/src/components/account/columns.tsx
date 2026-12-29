import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "@/components/data-table/data-table-features";
import { type Account } from "@/schemas/account";
import { MoreHorizontal } from "lucide-react";
import { 
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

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
        cell: (info) => {
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={<Button variant="ghost" className="h-8 w-8 p-0" />}
                    >
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-center">Actions</DropdownMenuLabel>
                            <DropdownMenuItem 
                                render={<Link to="/account" search={{ id: info.row.original.id }} />}
                                className="justify-center">
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="justify-center">Delete</DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>  
            );
        }
    })
]);