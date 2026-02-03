import {useEffect, useState} from "react";
import type {Location} from "@/core/types/Location.ts";
import fetchCity from "@/api/fetchCity.ts";
import useDebounce from "@/core/hooks/useDebounce.ts";

function Search(
    {
        onSelect,
    }: {
        onSelect: (location: Location) => void;
    }
) {
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState<number>(-1);
    const [results, setResults] = useState<Location[]>([]);
    const debouncedQuery = useDebounce(query);

    useEffect(() => {
        if (debouncedQuery.length < 2) return;

        async function search() {
            const data = await fetchCity({mode: "direct", q: debouncedQuery})
            console.log(data)
            setResults(() => data);
        }

        search();
    }, [debouncedQuery]);

    function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (!results.length) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setActiveIndex((i) =>
                    i < results.length - 1 ? i + 1 : 0
                );
                break;

            case "ArrowUp":
                e.preventDefault();
                setActiveIndex((i) =>
                    i > 0 ? i - 1 : results.length - 1
                );
                break;

            case "Enter":
                e.preventDefault();
                if (activeIndex >= 0) {
                    onSelect(results[activeIndex]);
                }
                break;
        }
    }

    return (
        <div
            className="absolute top-1/2 -left-2 h-full w-[clamp(16rem,40vw,28rem)] -translate-y-1/2 -translate-x-full"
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
                className={`w-full h-full text-black text-lg bg-white px-2 ${results.length > 0 ? "rounded-t-lg" : "rounded-lg"}`}
            />
            {results.length > 0 && (
                <ul
                    className="w-full text-lg bg-white text-black/80 rounded-b-lg"
                >
                    {results.map((city, i) => (
                        <li
                            key={`${city.lat}-${city.lon}`}
                            className={`px-2 py-1 border-t border-black/20 rounded-b-lg ${activeIndex === i ? "bg-blue-100" : ""}`}
                        >
                            <button
                                onClick={() => {
                                    onSelect(city);
                                    setActiveIndex(-1);
                                }}
                                className="w-full h-full text-left"
                            >
                                {city.name}, {city.state && `${city.state},`} {city.country}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Search;