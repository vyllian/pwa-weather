import type {ReactNode} from "react";

function Badge(
    {
        children
    }: {
        children: ReactNode;
    }
) {
    return (
        <div
            className="py-2 px-3 rounded-4xl bg-white/10 text-sm border border-white/30"
        >
            {children}
        </div>
    )
}

export default Badge;