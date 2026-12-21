import { Spinner } from "../ui/spinner";

export function RoutePending() {
    return (
        <div className="flex items-center justify-center my-16">
            <Spinner />
        </div>
    );
}