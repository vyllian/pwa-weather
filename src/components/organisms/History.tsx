import StatCard from "@/components/templates/StatCard.tsx";
import {useEffect, useState} from "react";
import type {CurrentWeather} from "@/core/types/WeatherForecast.ts";
import fetchWeather from "@/api/fetchWeather.ts";
import fetchCity from "@/api/fetchCity.ts";

function History(
    {
        cities
    }: {
        cities: { lon: number, lat: number }[];
    }
) {
    const [history, setHistory] = useState<{ city: string, forecast: CurrentWeather }[]>([]);

    useEffect(() => {
        async function getForecast(cities: { lon: number, lat: number }[]) {
            const citiesData = await Promise.all(
                cities.map(async coord => {
                    const [forecast, city] = await Promise.all([
                        fetchWeather(coord),
                        fetchCity(coord)
                    ]);

                    return {
                        city: city.name,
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
            className="w-full h-full"
        >
            <p>
                Recently searched
            </p>
            <div
                className="w-full h-full overflow-y-scroll"
            >
                {
                    history.length === 0 ? (
                        <p>
                            No recent data
                        </p>
                    ) : (
                        history.map(item => (
                            <StatCard
                                title={item.city}
                                key={item.city}
                            >
                                <div>
                                    {item.forecast.temp},
                                    {item.forecast.weather[0].main}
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