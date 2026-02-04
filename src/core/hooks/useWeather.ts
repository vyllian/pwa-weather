import { useState, useEffect, useCallback, useTransition } from "react";
import fetchWeather from "@/api/fetchWeather";
import fetchImage from "@/api/fetchImage";
import fetchCity from "@/api/fetchCity";
import { getSearchQuery } from "@/core/utils/formUnsplashQuery";
import { addToSession, getFromSession } from "@/core/utils/manageSessions";
import { getCurrentLocation } from "@/core/utils/getCurrentLocation";
import type { WeatherForecast } from "@/core/types/WeatherForecast";
import type { Location } from "@/core/types/Location";
import type { Photo } from "@/core/types/Photo";

export function useWeather() {
    const [isPending, startTransition] = useTransition();
    const [weather, setWeather] = useState<WeatherForecast | null>(null);
    const [img, setImg] = useState<Photo | null>(() => getFromSession("last-image"));
    const [location, setLocation] = useState<Location | null>(() => getFromSession("last-location"));
    const [updatedAt, setUpdatedAt] = useState<Date | null>(() => getFromSession("last-updated-at"));
    const [error, setError] = useState<string | null>(null);

    const transition= (nextImg:Photo|null, weatherData:WeatherForecast, cityData:Location|null) => {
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

    const loadData = useCallback(async (lat: number, lon: number, existingLocation?: Location) => {
        try {
            const weatherPromise = fetchWeather({ lat, lon });
            const cityPromise = !existingLocation
                ? fetchCity({ mode: "reverse", lat, lon }).then(res => res[0])
                : existingLocation;

            const [weatherData, cityData] = await Promise.all([weatherPromise, cityPromise]);

            const searchQuery = getSearchQuery(weatherData);
            let nextImg = img;

            if (!img || searchQuery !== img.query) {
                nextImg = await fetchImage(searchQuery);
                const i = new Image();
                i.src = nextImg.urls.full;
                await new Promise((resolve) => { i.onload = resolve; });
            }

            transition(nextImg, weatherData, cityData);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load data");
        }
    }, [img]);

    useEffect(() => {
        getCurrentLocation((pos, geoError) => {
            if (geoError) {
                setError(geoError);
                return;
            }
            if (pos) {
                const { latitude: lat, longitude: lon } = pos.coords;
                const savedLoc = getFromSession<Location>("last-location");
                const hasMoved = !savedLoc ||
                    Math.abs(savedLoc.lat - lat) > 0.05 ||
                    Math.abs(savedLoc.lon - lon) > 0.05;

                loadData(lat, lon, hasMoved ? undefined : savedLoc);
            }
        });
    }, [loadData]);

    return { weather, img, location, updatedAt, isPending, error, setLocation, transition };
}