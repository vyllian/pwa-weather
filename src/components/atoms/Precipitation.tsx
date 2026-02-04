function Precipitation(
    {
        current,
        inAnHour,
        inThreeHours,
    }: {
        current: number;
        inAnHour?: number;
        inThreeHours?: number;
    }
) {
    return (
        <div
            className="h-full flex flex-col justify-between"
        >
            <p
                className="text-4xl md:text-6xl text-center font-bold"
            >
                {current}
                <span
                    className="text-2xl md:text-3xl"
                >
                    %
                </span>
            </p>
            <div>
                <div
                    className="flex justify-between text-lg text-white/75"
                >
                    <p>
                        Next hour:
                    </p>
                    <p>
                        {inAnHour}%
                    </p>
                </div>
                <div
                    className="flex justify-between text-lg text-white/75"
                >
                    <p>
                        Next 3 hours:
                    </p>
                    <p>
                        {inThreeHours}%
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Precipitation;