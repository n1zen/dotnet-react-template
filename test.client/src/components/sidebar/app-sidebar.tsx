import { Link, useMatchRoute } from "@tanstack/react-router";

import {
    Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
    SidebarGroupContent, SidebarHeader, SidebarMenu,
    SidebarMenuButton, SidebarMenuItem, useSidebar
} from "@/components/ui/sidebar";
import { type NavUserProps } from "@/schemas/props";
import { NavUser } from "./nav-user";
import { GalleryVerticalEnd } from "lucide-react";
import { Separator } from "../ui/separator";

export function AppSidebar({ user, onLogout, isLoggingOut }: NavUserProps) {
    const matchRoute = useMatchRoute();
    const { setOpenMobile } = useSidebar();

    return(
        <Sidebar>
            <SidebarHeader>
                <Link to="/" className="flex items-center gap-2 font-medium ml-2 my-2">
                    <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                        <GalleryVerticalEnd className="size-4"/>
                    </div>
                    Acme Inc.
                </Link>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-2">
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    render={<Link to="/" />}
                                    isActive={!!matchRoute({ to: "/" })}
                                    onClick={() => setOpenMobile(false)}
                                >
                                    Weather
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        {user.roles.includes("Admin") && (
                            <>
                            <Separator />
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    render={<Link to="/accounts" />}
                                    isActive={!!matchRoute({ to: "/accounts" })}
                                    onClick={() => setOpenMobile(false)}
                                >
                                    Accounts
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            </>
                        )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            
            <SidebarFooter>
                <NavUser user={user} onLogout={onLogout} isLoggingOut={isLoggingOut} />
            </SidebarFooter>
        </Sidebar>
    );
}