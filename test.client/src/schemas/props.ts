// Nav Props
import { type User } from "@/schemas/auth";
export type NavUserProps = {
    user: User;
    onLogout: () => void;
    isLoggingOut: boolean;
};

import { type Account } from "@/schemas/account";
export type DeleteAccDialogProps = {
    account: Account;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}