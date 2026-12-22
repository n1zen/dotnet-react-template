import { createFileRoute } from '@tanstack/react-router';

import { forecastQueryOptions } from '@/queries/weather';
import { useSuspenseQuery } from '@tanstack/react-query';
import { DataTable } from '@/components/data-table/data-table';
import { columns } from '@/components/weather/columns';

export const Route = createFileRoute('/_authenticated/')({
    
    // Load forecasts
    loader: async ({ context }) => {
        await context.queryClient.query({ ...forecastQueryOptions, staleTime: "static" });
    },
    component: App
});



function App() {

    // fetch forecasts
    const { data: forecasts } = useSuspenseQuery(forecastQueryOptions);
    
    return (
        <div>
            <h1 id="tableLabel">Weather forecast</h1>
            <p>This component demonstrates fetching data from the server.</p>
            <DataTable columns={columns} data={forecasts}/>
        </div>
    );
}