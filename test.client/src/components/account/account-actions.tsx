import { Link } from "@tanstack/react-router";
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

import { type Account } from "@/schemas/account";
import { useState } from "react";
import { DeleteAccDialog } from "./delete-account-dialog";

export function AccountActions({ account }: { account: Account }) {
    const [open, setOpen] = useState(false);

            return (
            <>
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
                                render={<Link to="/account" search={{ id: account.id }} />}
                                className="justify-center">
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="justify-center"
                                onClick={()=>setOpen(true)}
                            >
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu> 
                
                <DeleteAccDialog
                    key={account.id}
                    account={account}
                    open={open}
                    onOpenChange={setOpen}
                />
            </>
            );
}