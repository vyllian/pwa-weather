import type {CurrentWeather} from "@/core/types/WeatherForecast.ts";
import Badge from "@/components/atoms/Badge.tsx";

function MainDisplay(
    {
        current,
    }:{
        current: CurrentWeather
    }
) {
    return(
        <main
            className="w-full h-full px-2 flex flex-col justify-around items-center"
        >
            <div
                className="self-end"
            >
                <Badge>
                    Feels like: {Math.round(current.feels_like)}°
                </Badge>
            </div>
            <div
                className="text-6xl md:text-8xl font-bold"
            >
                {Math.round(current.temp)}°
            </div>
            <div
                className="text-xl md:text-3xl text-center"
            >
                <p>
                    {current.weather[0].main}
                </p>
                <p>
                    {current.weather[0].description}
                </p>
            </div>
        </main>
    )
}

export default MainDisplay;