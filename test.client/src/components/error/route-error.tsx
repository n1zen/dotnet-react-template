import {
    type ErrorComponentProps,
    useRouter
} from "@tanstack/react-router";
import { 
    Alert,
    AlertTitle,
    AlertDescription,
    AlertAction
} from "../ui/alert";
import {
    Button
} from "../ui/button";
import { SpamIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { getErrorMessage } from "@/api/auth";

export function RouteError({ error }: ErrorComponentProps) {
    const router = useRouter();

    return (
        <div className="flex items-center justify-center my-16 flex-col gap-4">
            <Alert variant="destructive">
                <HugeiconsIcon icon={SpamIcon}/>
                <AlertTitle>An error occurred</AlertTitle>
                <AlertDescription>{getErrorMessage(error)}</AlertDescription>
                <AlertAction>
                    <Button size="sm" variant="outline" onClick={() => router.invalidate}>
                        Try Again
                    </Button>
                </AlertAction>
            </Alert>
        </div>
    );
}