import * as z from 'zod';

// forecast structure and schema
export const forecastSchema = z.object({
    date: z.string(),
    temperatureC: z.number(),
    temperatureF: z.number(),
    summary: z.string()
});

export type Forecast = z.infer<typeof forecastSchema>