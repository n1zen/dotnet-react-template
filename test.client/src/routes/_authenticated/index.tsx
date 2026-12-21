import { createFileRoute, redirect, Navigate } from '@tanstack/react-router';

import { forecastQueryOptions } from '@/queries/weather';
import { useSuspenseQuery } from '@tanstack/react-query';

export const Route = createFileRoute('/_authenticated/')({
    
    // Load forecasts
    loader: async ({ context }) => {
        const forecasts = await context.queryClient.query({ ...forecastQueryOptions, staleTime: "static" });
        if (!forecasts) throw redirect({ to: '/login' });
    },
    component: App
});



function App() {

    // fetch forecasts
    const { data: forecasts } = useSuspenseQuery(forecastQueryOptions);

    const contents = () => {
        if (!forecasts) {
            return (
                <Navigate to="/login" />
            );
        }
        return (
                <table aria-labelledby="tableLabel">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Temp. (C)</th>
                            <th>Temp. (F)</th>
                            <th>Summary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {forecasts.map(forecast =>
                            <tr key={forecast.date}>
                                <td>{forecast.date}</td>
                                <td>{forecast.temperatureC}</td>
                                <td>{forecast.temperatureF}</td>
                                <td>{forecast.summary}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
        );
    }
    return (
        <div>
            <h1 id="tableLabel">Weather forecast</h1>
            <p>This component demonstrates fetching data from the server.</p>
            {contents()}
        </div>
    );
}