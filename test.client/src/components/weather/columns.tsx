import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "@/components/data-table/data-table-features";
import { type Forecast } from "@/schemas/weather";

const columnHelper = createColumnHelper<DataTableFeatures, Forecast>();

export const columns = columnHelper.columns([
    columnHelper.accessor("date", {
        header: "Date",
    }),
    columnHelper.accessor("temperatureC", {
        header: "C°",
    }),
    columnHelper.accessor("temperatureF", {
        header: "F°",
    }),
    columnHelper.accessor("summary", {
        header: "Summary",
    }),
]);