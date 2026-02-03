import fetchWeather from "@/api/fetchWeather.ts";
import fetchImage from "@/api/fetchImage.ts";
import {useCallback, useEffect, useState, useTransition} from "react";
import Header from "@/components/organisms/Header.tsx";
import fetchCity from "@/api/fetchCity.ts";
import type {Photo} from "@/core/types/Photo.ts";
import type {WeatherForecast} from "@/core/types/WeatherForecast.ts";
import type {Location} from "@/core/types/Location.ts";
import {getSearchQuery} from "@/core/utils/formUnsplashQuery.ts";
import MainDisplay from "@/components/organisms/MainDisplay.tsx";
import StatCard from "@/components/templates/StatCard.tsx";
import Precipitation from "@/components/atoms/Precipitation.tsx";
import WindDisplay from "@/components/atoms/WindDisplay.tsx";
import windIcon from "@/assets/icons/wind.svg";
import rainIcon from "@/assets/icons/rain.svg";
import tempIcon from "@/assets/icons/temperature.svg";
import {getNextPrecipitation} from "@/core/utils/transformWeather.ts";
import TemperaturePlot from "@/components/organisms/TemperaturePlot.tsx";
import History from "@/components/organisms/History.tsx";
import {addToSession, getAllCityHistory, getFromSession} from "@/core/utils/manageSessions.ts";
import {getCurrentLocation} from "@/core/utils/getCurrentLocation.ts";
import LoadingIndicator from "@/components/atoms/LoadingIndicator.tsx";

function App() {
    const [isPending, startTransition] = useTransition();

    const [weather, setWeather] = useState<WeatherForecast | null>(null);

    const [img, setImg] = useState<Photo | null>(() => getFromSession("last-image"));
    const [location, setLocation] = useState<Location | null>(() => getFromSession("last-location"));
    const [updatedAt, setUpdatedAt] = useState<Date | null>(() => getFromSession("last-updated-at"));

    const updateWeather = useCallback( async (lat:number, lon:number)=>{
        const weatherData = await fetchWeather({ lat, lon });
        const searchQuery = getSearchQuery(weatherData);

        let nextImg = img;
        if (searchQuery !== img?.query || !img) {
            nextImg = await fetchImage(searchQuery);
            await new Promise((resolve) => {
                const i = new Image();
                i.src = nextImg!.urls.full;
                i.onload = resolve;
            });
        }
        return {weatherData, nextImg}
    },[img])

    function transition(nextImg:Photo|null, weatherData:WeatherForecast, cityData:Location|null){
        startTransition(() => {
            setImg(nextImg);
            setWeather(weatherData);
            setLocation(cityData);
            setUpdatedAt(new Date());

            addToSession("last-image", JSON.stringify(nextImg));
            addToSession("last-location", JSON.stringify(cityData));
            addToSession("last-updated-at", new Date().toISOString());
        });
    }

    useEffect(() => {
        async function updateInfo(pos: GeolocationPosition) {
            const { latitude: lat, longitude: lon } = pos.coords;

           const {weatherData, nextImg} = await updateWeather(lat, lon);

            let cityData = location;
            const hasMoved = !location ||
                Math.abs(location.lat - lat) > 0.05 ||
                Math.abs(location.lon - lon) > 0.05;

            if (hasMoved) {
                const cities = await fetchCity({mode:"reverse", lat, lon});
                cityData = cities[0];
            }

            transition(nextImg, weatherData, cityData)
        }

        getCurrentLocation(updateInfo);
    }, []);

    useEffect(() => {
        async function update(newLocation:Location){
            const {weatherData, nextImg} = await updateWeather(newLocation.lat, newLocation.lon);
            transition(nextImg, weatherData, location);
        }
        if (location)
            update(location);

    }, [location, updateWeather]);

    return (
        <section
            className={`w-full h-[100vh] bg-cover p-5 grid grid-cols-12 grid-rows-12 gap-4 transition-opacity duration-1000 ${isPending ? 'opacity-90' : 'opacity-100'}`}
            style={{
                backgroundImage: img ? `url(${img.urls.full})` : "none",
                backgroundColor: "pink"
            }}
        >
            {!(location && weather && updatedAt) ? (
                <div
                    className="w-full h-full flex items-center justify-center"
                >
                    <LoadingIndicator/>
                </div>
            ) : (
                <>
                    <div
                        className="col-start-1 col-end-13 row-start-1 row-end-3"
                    >
                        <Header
                            location={location}
                            setLocation={setLocation}
                            updatedAt={updatedAt}
                        />
                    </div>
                    <div
                        className="col-start-4 col-end-10 row-start-3 row-end-8"
                    >
                        <MainDisplay current={weather.current}/>
                    </div>
                    <aside
                        className="col-start-1 col-end-4 row-start-3 row-end-7"
                    >
                        <StatCard
                            title="Precipitation"
                            icon={rainIcon}
                        >
                            <Precipitation
                                current={getNextPrecipitation(0, weather.hourly)}
                                inAnHour={getNextPrecipitation(1, weather.hourly)}
                                inThreeHours={getNextPrecipitation(3, weather.hourly)}
                            />
                        </StatCard>
                    </aside>
                    <aside
                        className="col-start-1 col-end-4 row-start-7 row-end-13"
                    >
                        <StatCard
                            title="Wind"
                            icon={windIcon}
                        >
                            <div
                                className="h-full flex flex-col items-center justify-between"
                            >
                                <WindDisplay degree={weather.current.wind_deg}/>
                                <p
                                    className="text-center text-3xl font-bold"
                                >
                                    Speed: {weather.current.wind_speed} m/s
                                </p>
                                <div
                                    className="w-full flex justify-between text-lg text-white/75"
                                >
                                    <p>
                                        Gusts:
                                    </p>
                                    <p>
                                        {weather.current.wind_gust} m/s
                                    </p>
                                </div>
                            </div>
                        </StatCard>
                    </aside>
                    <div
                        className="col-start-4 col-end-13 row-start-8 row-end-13"
                    >
                        <StatCard
                            title="Temperature"
                            icon={tempIcon}
                        >
                            <TemperaturePlot forecast={weather.hourly}/>
                        </StatCard>
                    </div>
                    <aside
                        className="col-start-10 col-end-13 row-start-3 row-end-8"
                    >
                        <History
                            cities={getAllCityHistory()}
                            setLocation={setLocation}
                        />
                    </aside>
                </>
            )}
        </section>
    )
}

export default App