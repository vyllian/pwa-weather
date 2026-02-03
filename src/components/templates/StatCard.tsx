import type {ReactNode} from "react";

function StatCard(
    {
        title,
        icon,
        onClick,
        children
    }:{
        title?: string,
        icon?: string,
        onClick?: () => void,
        children: ReactNode
    }
) {
    return(
        <div
            className={`w-full h-full p-5 bg-white-blured flex flex-col gap-4 rounded-4xl ${onClick ? "cursor-pointer": ""} before:border-gradient before:border-gradient-gray`}
            onClick={onClick}
        >
            {(title || icon) && (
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
                    {title && (
                        <p
                            className="text-xl"
                        >
                            {title}
                        </p>
                    )}
                </div>
            )}
            {children}
        </div>
    )
}

export default StatCard;