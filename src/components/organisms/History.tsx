import StatCard from "@/components/templates/StatCard.tsx";
import {useEffect, useState} from "react";
import type {CurrentWeather} from "@/core/types/WeatherForecast.ts";
import fetchWeather from "@/api/fetchWeather.ts";
import type {Location} from "@/core/types/Location.ts";

function History(
    {
        cities,
        setLocation,
    }: {
        cities: Location[],
        setLocation: (location: Location) => void,
    }
) {
    const [history, setHistory] = useState<{ city: Location, forecast: CurrentWeather }[]>([]);

    useEffect(() => {
        async function getForecast(cities: Location[]) {
            if(cities.length === 0) return;
            const citiesData = await Promise.all(
                cities.map(async city => {
                    const forecast = await fetchWeather({lat:city.lat, lon:city.lon});

                    return {
                        city: city,
                        forecast: forecast.current
                    };
                })
            );
            setHistory(citiesData);
        }

        getForecast(cities);

    }, [cities]);

    return (
        <div
            className="w-full h-full flex flex-col gap-2 justify-start items-center md:items-end"
        >
            <p
                className={`self-center text-xl opacity-${history.length===0? "80" : "90"}`}
            >
                Recently searched:
            </p>
            <div
                className="w-full max-w-64 flex flex-col justify-start items-center gap-2 overflow-y-auto"
                style={{scrollbarColor: "white transparent"}}
            >
                {
                    history.length === 0 ? (
                        <p
                            className="text-lg text-center opacity-75"
                        >
                            No recent data
                        </p>
                    ) : (
                        history.map(item => (
                            <StatCard
                                key={item.city.name}
                                onClick={()=>setLocation(item.city)}
                            >
                                <div
                                    className="flex flex-col items-center justify-start text-lg"
                                >
                                    <div
                                        className="w-full flex items-center justify-between"
                                    >
                                        <p>
                                            {item.city.name}
                                        </p>
                                        <p>
                                            {item.forecast.temp}°
                                        </p>
                                    </div>
                                    <p
                                        className="self-start text-md opacity-85"
                                    >
                                        {item.forecast.weather[0].main}
                                    </p>
                                </div>
                            </StatCard>
                        ))
                    )
                }
            </div>
        </div>
    )
}

export default History;