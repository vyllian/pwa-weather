function WindDisplay(
    {
        degree,
        speed
    }:{
        degree: number;
        speed: number;
    }
) {
    return (
        <div
            className="w-full flex flex-col justify-center items-center gap-y-3"
        >
            <div
                className="relative max-w-36 w-full aspect-square p-2 rounded-full border border-dashedborder-white/80 flex flex-col items-center justify-between "
            >
                <p>N</p>
                <div
                    className="w-full flex items-center justify-between"
                >
                    <p>W</p>
                    <p>E</p>
                </div>
                <p>S</p>
                <div
                    className="w-1/3 h-fit absolute top-1/2 left-1/2"
                    style={{transform: `translate(-50%, -50%) rotate(${degree+90}deg)`}}
                >
                    <hr
                        className="w-full h-0.5 border-none bg-white
                    before:size-1.5 before:border-t-2 before:border-l-2 before:border-white before:absolute before:top-1/2 before:right-0 before:-translate-y-1/2 before:rotate-[135deg]"
                    />
                </div>
            </div>
            <p
                className="text-center text-3xl font-bold"
            >
                {speed} m/s
            </p>
        </div>

    )
}

export default WindDisplay;