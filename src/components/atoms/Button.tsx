import type {MouseEventHandler, ReactNode} from "react";

function Button(
    {
        type = "button",
        children,
        onClick,
        variant,
    }: {
        type?: "button" | "submit" | "reset";
        children: ReactNode,
        variant: "primary" | "secondary" | "disabled",
        onClick: MouseEventHandler<HTMLButtonElement>;
    }
) {
    return (
        <button
            type={type}
            disabled={variant === "disabled"}
            onClick={onClick}
            className={`btn-${variant} relative text-lg/6 px-4 py-2 rounded-4xl transition duration-300 ease-in-out cursor-pointer`}
        >
            {children}
        </button>
    )
}

export default Button;