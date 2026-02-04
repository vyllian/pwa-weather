import Button from "@/components/atoms/Button.tsx";
import type {Location} from "@/core/types/Location.ts";
import searchIcon from "@/assets/icons/search.svg"
import crossIcon from "@/assets/icons/cross.svg"
import {useState} from "react";
import Search from "@/components/organisms/Search.tsx";
import {addCityToHistory} from "@/core/utils/manageSessions.ts";

function Header(
    {
        location,
        setLocation,
        updatedAt,
    }: {
        location: Location,
        setLocation: (location: Location) => void,
        updatedAt: Date,
    }
) {
    const [openSearch, setOpenSearch] = useState(false);

    function formatDate(date: Date): string {
        const day = date.getDate();
        const month = date.toLocaleString('en-US', {month: 'short'});
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');

        return `${day} ${month} ${hours}:${minutes}`;
    }

    return (
        <>
            <header
                className="w-full h-full gap-y-0 flex justify-center items-center flex-wrap md:justify-between"
            >
                <h1
                    className="text-3xl font-bold italic"
                >
                    MyWeatherApp
                </h1>
                <p
                    className="relative self-end text-xl md:text-2xl text-center pl-8 before:bg-[url(/icons/location-pin.svg)] before:size-7 before:absolute before:left-0 before:top-0 before:bg-contain"
                >
                    {`${location.name}, ${location.state}, ${location.country} `}
                    <span
                        className="text-lg"
                    >
                    ({formatDate(updatedAt)})
                </span>
                </p>
                <div
                    className="relative flex items-center justify-end gap-2"
                >
                    {openSearch && (
                        <Search
                            onSelect={(city: Location) => {
                                addCityToHistory(location);
                                setLocation(city);
                                setOpenSearch(false)
                            }}
                        />
                    )}
                    <Button variant="primary" onClick={() => {
                        setOpenSearch((prev: boolean) => !prev)
                    }}>
                        <img src={openSearch ? crossIcon : searchIcon} alt="Search for city" width={24} height={24}/>
                    </Button>
                    <Button variant="primary" onClick={() => {
                    }}>
                        Download App
                    </Button>
                </div>
            </header>
        </>
    )
}

export default Header;