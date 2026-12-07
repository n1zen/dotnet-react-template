import axios from 'axios';
import * as z from 'zod';
import { type Forecast, forecastSchema } from '../schemas/weather';

const api = axios.create({
    baseURL: '/weatherforecast'
});

export async function getWeatherForecast(): Promise<Forecast[] | null> {
    try {
        const response = await api.get('');
        return z.array(forecastSchema).parse(response.data);
    } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 401) {
            return null;
        }
        throw err;
    }
}