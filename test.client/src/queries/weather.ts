import { getWeatherForecast } from "@/api/weather";
import { queryOptions } from "@tanstack/react-query";

export const forecastQueryOptions = queryOptions({
    queryKey: ["forecast"],
    queryFn: getWeatherForecast,
    staleTime: 5 * 60 * 1000
});