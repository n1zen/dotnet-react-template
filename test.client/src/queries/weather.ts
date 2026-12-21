import { getWeatherForecast } from "@/api/weather";
import { queryOptions } from "@tanstack/react-query";

// queries/fetches forecast API
export const forecastQueryOptions = queryOptions({
    queryKey: ["forecast"],
    queryFn: getWeatherForecast
});