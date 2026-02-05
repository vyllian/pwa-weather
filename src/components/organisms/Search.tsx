import {useEffect, useState} from "react";
import type {Location} from "@/core/types/Location.ts";
import fetchCity from "@/api/fetchCity.ts";
import useDebounce from "@/core/hooks/useDebounce.ts";
import {getCurrentLocation} from "@/core/utils/getCurrentLocation.ts";

function Search(
    {
        onSelect,
    }: {
        onSelect: (location: Location) => void;
    }
) {
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(-1);
    const [results, setResults] = useState<Location[]>([]);
    const debouncedQuery = useDebounce(query);

    useEffect(() => {
        if (debouncedQuery.length < 2) return;

        async function search() {
            const data = await fetchCity({mode: "direct", q: debouncedQuery})
            setResults(() => data);
        }

        search();
    }, [debouncedQuery]);

    async function goToCurrentLocation(pos:GeolocationPosition | null){
        if (!pos) return;
        const { latitude: lat, longitude: lon } = pos.coords;
        const cities = await fetchCity({mode:"reverse", lat, lon});
        onSelect(cities[0]);
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        const totalItems = results.length + 1;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActiveIndex((i) =>
                    i < totalItems - 1 ? i + 1 : 0
                );
                break;

            case "ArrowUp":
                e.preventDefault();
                setActiveIndex((i) =>
                    i > 0 ? i - 1 : totalItems - 1
                );
                break;

            case "Enter":
                e.preventDefault();
                if (activeIndex > 0) {
                    onSelect(results[activeIndex-1]);
                } else if(activeIndex === 0){
                    getCurrentLocation(goToCurrentLocation);
                }
                break;
        }
    }

    return (
        <div
            className="absolute top-1/2 -left-2 z-10 h-full w-[clamp(16rem,40vw,28rem)] -translate-y-1/2 -translate-x-full"
        >
            <input
                type="text"
                id="search"
                value={query}
                onKeyDown={onKeyDown}
                onChange={(e) => {
                    setQuery(e.target.value);
                    if (e.target.value.length < 2)
                        setResults([]);
                }}
                placeholder="Start entering city"
                className="w-full h-full text-black text-lg bg-white px-2 rounded-t-lg"
            />
            <ul
                className="w-full text-lg bg-white text-black/80 rounded-b-lg cursor-pointer"
            >
                <li
                    className={`px-2 py-1 border-t border-black/20 ${results.length===0 ? "rounded-b-lg" : ""} ${activeIndex === 0 ? "bg-blue-100" : ""}`}
                >
                    <button
                        onClick={() => {
                            getCurrentLocation(goToCurrentLocation);
                            setActiveIndex(-1);
                        }}
                        className="w-full h-full text-left cursor-pointer"
                    >
                        Current location
                    </button>
                </li>
                {results.length > 0 && (
                    <>
                        {results.map((city, i) => (
                            <li
                                key={`${city.lat}-${city.lon}`}
                                className={`px-2 py-1 border-t border-black/20 ${i===results.length-1 ? "rounded-b-lg" : ""} ${activeIndex === i+1 ? "bg-blue-100" : ""}`}
                            >
                                <button
                                    onClick={() => {
                                        onSelect(city);
                                        setActiveIndex(-1);
                                    }}
                                    className="w-full h-full text-left cursor-pointer"
                                >
                                    {city.name}, {city.state && `${city.state},`} {city.country}
                                </button>
                            </li>
                        ))}
                    </>
                )}
            </ul>

        </div>
    )
}

export default Search;