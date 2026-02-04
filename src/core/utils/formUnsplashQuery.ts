import type {WeatherForecast} from "@/core/types/WeatherForecast.ts";

const weatherImageMap: Record<string, string> = {
    "2": "lightning storm dark sky city",
    "3": "rainy window city lights",
    "5": "rain street photography cinematic",
    "6": "snowy forest winter landscape cozy",
    "7": "foggy forest moody mysterious",
    "800": "clear blue sky sunny landscape",
    "801": "partly cloudy sky sunset",
    "802": "cloudy sky cinematic",
    "803": "overcast moody sky",
    "804": "dark overcast clouds"
};

export function getSearchQuery (weather: WeatherForecast){
    const condition = weather.current.weather[0];
    const id = condition.id.toString();
    const group = id[0];
    const isNight = condition.icon.endsWith('n');

    const base = weatherImageMap[id] || weatherImageMap[group] || "nature landscape";
    return `${base} ${isNight ? "night" : "day"}`;
}