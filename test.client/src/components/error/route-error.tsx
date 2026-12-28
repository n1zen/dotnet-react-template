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
import { OctagonX } from "lucide-react";

import { getErrorMessage } from "@/api/auth";

export function RouteError({ error }: ErrorComponentProps) {
    const router = useRouter();

    const handleClick = () => router.invalidate();

    return (
        <div className="flex items-center justify-center my-16 flex-col gap-4">
            <Alert variant="destructive">
                <OctagonX />
                <AlertTitle>An error occurred</AlertTitle>
                <AlertDescription>{getErrorMessage(error)}</AlertDescription>
                <AlertAction>
                    <Button size="sm" variant="outline" onClick={handleClick}>
                        Try Again
                    </Button>
                </AlertAction>
            </Alert>
        </div>
    );
}