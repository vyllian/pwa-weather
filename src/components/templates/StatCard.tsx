import type {ReactNode} from "react";

function StatCard(
    {
        title,
        icon,
        children
    }:{
        title: string,
        icon?: string,
        children: ReactNode
    }
) {
    return(
        <div
            className="w-full h-full p-5 bg-white-blured flex flex-col gap-4 rounded-4xl before:border-gradient before:border-gradient-gray"
        >
            <div
                className="flex items-center justify-start gap-2"
            >
                {icon && (
                    <img
                        src={icon}
                        alt={title}
                        className="w-6 object-contain"
                    />
                )}
                <p
                    className="text-xl"
                >
                    {title}
                </p>
            </div>

            {children}
        </div>
    )
}

export default StatCard;