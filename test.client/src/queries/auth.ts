import { getCurrentUser } from "@/api/auth";
import { queryOptions } from "@tanstack/react-query";

// queries/fetches current logged in user
export const currentUserQueryOptions = queryOptions({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000
});