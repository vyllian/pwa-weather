import {handleRequest} from "@/api/http.ts";
import {WEATHER_API_KEY} from "@/core/storage/constants.ts";
import type {WeatherForecast} from "@/core/types/WeatherForecast.ts";

const API_KEY = WEATHER_API_KEY;
const URL = "https://api.openweathermap.org/data/3.0/onecall";

async function fetchWeather(coord: {lon: number, lat: number}): Promise<WeatherForecast> {
    const params = {
        units: "metric",
        appid: API_KEY,
        ...coord
    }
    return await handleRequest(URL, params);
}

export default fetchWeather;