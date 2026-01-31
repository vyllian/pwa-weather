import type {HourlyForecast} from "@/core/types/WeatherForecast.ts";

export function getNextPrecipitation(inHours: number, weather: HourlyForecast[]) :number {
    const currentTime = new Date().getTime();
    const timeSec = Math.floor(currentTime/ 1000);
    const targetTimeSec = timeSec + inHours * 60 * 60;

    const forecast = weather.find(hourForecast => {
        return hourForecast.dt >= targetTimeSec;
    });
    return forecast ? forecast.pop : 0;
}

function getLocalMidnightSec(timezoneOffset: number) {
    const now = new Date((Date.now() / 1000 + timezoneOffset) * 1000);
    now.setHours(24, 0, 0, 0);
    return Math.floor(now.getTime() / 1000) - timezoneOffset;
}

export function getTemperatureTillMidnight(forecast: HourlyForecast[]) {
    const timezoneOffset = new Date().getTimezoneOffset();
    const nowSec = Math.floor(Date.now() / 1000);
    const midnightSec = getLocalMidnightSec(timezoneOffset);

    return forecast.filter(f =>
        f.dt >= nowSec && f.dt < midnightSec
    ).map(h => ({
        hour: new Date((h.dt + timezoneOffset) * 1000).getHours(),
        temp: Math.round(h.temp),
    }));
}