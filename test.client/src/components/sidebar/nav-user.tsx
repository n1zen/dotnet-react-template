import { BadgeCheck, ChevronsUpDown, CircleUser, LogOut } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    useSidebar
} from "@/components/ui/sidebar";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator
}  from "@/components/ui/dropdown-menu";
import { type NavUserProps } from "@/schemas/props";
import { type User } from "@/schemas/auth";
import { Spinner } from "../ui/spinner";


function UserInfo({ user }: { user: User }) {
    return(
        <>
            <CircleUser className="size-8!" />
            <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-medium">{user.userName}</span>
                <span className="truncate text-xs">{user.email}</span>
            </div>
        </>
    );
}

export function NavUser({ user, onLogout, isLoggingOut }: NavUserProps) {
    const { isMobile } = useSidebar();

    return(
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                        <UserInfo user={user} />
                        <ChevronsUpDown className="ml-auto" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        side={isMobile ? "bottom" : "right"}
                        align="end"
                        className="min-w-56"
                    >
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="flex items-center gap-2 text-foreground">
                                <UserInfo user={user} />
                            </DropdownMenuLabel>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem render={<Link to="/account" />}>
                            <BadgeCheck />
                            Account
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={onLogout} disabled={isLoggingOut}>
                            {isLoggingOut ? (
                                <Spinner />
                            ) : (
                                <LogOut />
                            )}
                            {isLoggingOut ? "Logging out..." : "Log out"}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}