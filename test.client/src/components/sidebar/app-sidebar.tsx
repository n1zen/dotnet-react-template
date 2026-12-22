import { Link, useMatchRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
    Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
    SidebarGroupContent, SidebarHeader, SidebarMenu,
    SidebarMenuButton, SidebarMenuItem, useSidebar
} from "@/components/ui/sidebar";

type AppSidebarProps = {
    email: string;
    onLogout: () => void;
    isLoggingOut: boolean;
};

export function AppSidebar({ email, onLogout, isLoggingOut }: AppSidebarProps) {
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
                <p className="truncate px-2">{email}</p>
                <Button type="button" size="sm" onClick={onLogout} disabled={isLoggingOut}>
                    {isLoggingOut && <Spinner />}
                    {isLoggingOut ? "Logging out..." : "Log out"}
                </Button>
            </SidebarFooter>
        </Sidebar>
    );
}