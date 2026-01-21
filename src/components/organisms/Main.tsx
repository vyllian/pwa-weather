import type {CurrentWeather} from "@/core/types/WeatherForecast.ts";
import Badge from "@/components/atoms/Badge.tsx";

function Main(
    {
        current
    }:{
        current: CurrentWeather
    }
) {
    return(
        <main
            className="row-start-3 row-end-8 col-start-4 col-end-10 px-2 flex flex-col justify-around items-center"
        >
            <div
                className="self-end"
            >
                <Badge>
                    Feels like: {current.feels_like}°
                </Badge>
            </div>
            <div
                className="text-8xl  font-bold"
            >
                {current.temp}°
            </div>
            <div
                className="text-3xl text-center"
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

export default Main;