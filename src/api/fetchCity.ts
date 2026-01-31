import {handleRequest} from "@/api/http.ts";
import {WEATHER_API_KEY} from "@/core/storage/constants.ts";
import type {Location} from "@/core/types/Location.ts";

const API_KEY = WEATHER_API_KEY;
const URL = "http://api.openweathermap.org/geo/1.0/reverse";

async function fetchCity(coord: {lon: number, lat: number}): Promise<Location>  {
    const params = {
        appid: API_KEY,
        limit: 1,
        ...coord
    }
    const cities = await handleRequest(URL, params);
    return cities[0];
}

export default fetchCity;