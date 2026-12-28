import { getUsers } from "@/api/user";
import { queryOptions } from "@tanstack/react-query";

export const usersQueryOptions = queryOptions({
    queryKey: ["users"],
    queryFn: getUsers,
});