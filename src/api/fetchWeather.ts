import type {WeatherForecast} from "@/utils/types/WeatherForecast.ts";
import {WEATHER_API_KEY} from "@/utils/storage/constants.ts";
import {handleRequest} from "@/api/http.ts";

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