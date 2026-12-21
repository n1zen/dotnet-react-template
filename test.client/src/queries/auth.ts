import { getCurrentUser } from "@/api/auth";
import { queryOptions } from "@tanstack/react-query";

export const currentUserQueryOptions = queryOptions({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    staleTime: 5 * 60 * 1000
});