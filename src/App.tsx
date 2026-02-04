import Header from "@/components/organisms/Header.tsx";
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
import {getAllCityHistory} from "@/core/utils/manageSessions.ts";
import LoadingIndicator from "@/components/atoms/LoadingIndicator.tsx";
import {useWeather} from "@/core/hooks/useWeather.ts";

function App() {
    const {weather, img, location, updatedAt, isPending, error, setLocation} = useWeather();

    if (error) return <div className="text-white bg-red-500 p-10">{error}</div>;

    if (!(location && weather && updatedAt)) {
        return (
            <div className="w-full h-screen flex items-center justify-center">
                <LoadingIndicator/>
            </div>
        );
    }
    console.log(weather);
    return (
        <section
            className={`w-full h-[100vh] bg-cover p-5 grid grid-cols-12 grid-rows-12 gap-4 transition-opacity duration-1000 ${isPending ? 'opacity-90' : 'opacity-100'}`}
            style={{
                backgroundImage: img ? `url(${img.urls.full})` : "none",
                backgroundColor: "pink"
            }}
        >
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
        </section>
    )
}

export default App