import { Link, useMatchRoute } from "@tanstack/react-router";

import {
    Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
    SidebarGroupContent, SidebarHeader, SidebarMenu,
    SidebarMenuButton, SidebarMenuItem, useSidebar
} from "@/components/ui/sidebar";
import { type NavUserProps } from "@/schemas/props";
import { NavUser } from "./nav-user";

export function AppSidebar({ user, onLogout, isLoggingOut }: NavUserProps) {
    const matchRoute = useMatchRoute();
    const { setOpenMobile } = useSidebar();

    return(
        <Sidebar>
            <SidebarHeader>
                <span className="px-2 font-semibold">My App</span>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    render={<Link to="/" />}
                                    isActive={!!matchRoute({ to: "/" })}
                                    onClick={() => setOpenMobile(false)}
                                >
                                    Weather
                                </SidebarMenuButton>
                            </SidebarMenuItem>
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