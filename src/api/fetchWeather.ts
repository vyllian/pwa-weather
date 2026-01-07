
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const baseURL = "https://api.openweathermap.org/data/2.5/weather";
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

async function fetchWeather(city?: string, coord?: {lon: number, lat: number} ): Promise<void> {

    let location;
    if (city) {
        location = {
            q: city,
        }
    }
    if (coord) {
        location = {
            ...coord
        }
    }

    const params = {
        ...baseParams,
        ...location,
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