import Button from "@/components/atoms/Button.tsx";
import type {Location} from "@/utils/types/location.ts";

function Header(
    {
        location,
        updatedAt,
    }: {
        location: Location,
        updatedAt: Date,
    }
) {
     function formatDate(date: Date): string {
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');

        return `${day} ${month} ${hours}:${minutes}`;
    }

    return (
        <header
            className="row-start-1 row-end-3 col-start-1 col-end-13 gap-y-0 flex justify-between items-center"
        >
            {/*TODO: add funny animation*/}
            <h1
                className="text-3xl font-bold italic"
            >
                MyWeatherApp
            </h1>
            <p
                className="relative self-end text-2xl pl-8 before:bg-[url(/icons/location-pin.svg)] before:size-7 before:absolute before:left-0 before:top-0 before:bg-contain"
            >
                {`${location.name}, ${location.state}, ${location.country} `}
                <span
                    className="text-lg"
                >
                    ({formatDate(updatedAt)})
                </span>
            </p>
            <div
                className="flex items-center justify-end gap-2"
            >
                <Button variant="primary" onClick={() => {
                }}>
                    <img src="/icons/search.svg" alt="Search for city" width={24} height={24}/>
                </Button>
                <Button variant="primary" onClick={() => {
                }}>
                    Download App
                </Button>
            </div>
        </header>
    )
}

export default Header;