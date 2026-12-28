// Nav Props
import { type User } from "@/schemas/auth";
export type NavUserProps = {
    user: User;
    onLogout: () => void;
    isLoggingOut: boolean;
};