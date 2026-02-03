import {handleRequest} from "@/api/http.ts";
import {WEATHER_API_KEY} from "@/core/storage/constants.ts";
import type {Location} from "@/core/types/Location.ts";

const API_KEY = WEATHER_API_KEY;
const URL = "http://api.openweathermap.org/geo/1.0";

type ReverseGeocode = {
    mode: "reverse";
    lat: number;
    lon: number;
};

type DirectGeocode = {
    mode: "direct";
    q: string;
};

async function fetchCity(options: ReverseGeocode | DirectGeocode): Promise<Location[]>  {
    const {mode, ...params} = options;

    return await handleRequest(`${URL}/${mode}`, {
        appid: API_KEY,
        limit: 5,
        ...params
    });
}

export default fetchCity;