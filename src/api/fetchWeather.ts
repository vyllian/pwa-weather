import type {WeatherForecast} from "@/types/WeatherForecast.ts";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const baseURL = "https://api.openweathermap.org/data/3.0/onecall";
const baseParams = {
    units: "metric",
    appid: API_KEY,
}

function buildUrl(params: object): string {
    const urlObj = new URL(baseURL);

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                urlObj.searchParams.append(key, value.toString());
            }
        });
    }
    return urlObj.toString();
}

async function fetchWeather(coord: {lon: number, lat: number}): Promise<WeatherForecast> {
    const params = {
        ...baseParams,
        ...coord
    }

    const finalUrl = buildUrl(params);

    const response = await fetch(finalUrl, {method: "GET"})
        .catch((error) => {
            if (error.name === "AbortError") {
                throw new Error("Request was aborted");
            }
            throw error;
        });

    if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error");
        throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    return response.json();
}

export default fetchWeather;