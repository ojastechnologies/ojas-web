import type { CSSProperties, ReactNode } from "react";

/** A plain browser window around a photo or a live sample. */
export function BrowserFrame({ address, className = "", children }: { address?: string; className?: string; children: ReactNode }) {
    return (
        <div className={`overflow-hidden rounded-xl border border-ink-950/10 bg-white ${className}`}>
            <div className={`flex items-center gap-1.5 border-b border-ink-950/10 px-3 ${address ? "h-10" : "h-6"}`}>
                <span aria-hidden className="h-2 w-2 rounded-full bg-ink-950/15" />
                <span aria-hidden className="h-2 w-2 rounded-full bg-ink-950/15" />
                <span aria-hidden className="h-2 w-2 rounded-full bg-ink-950/15" />
                {address && <span className="mx-auto max-w-[70%] truncate rounded-full bg-pearl px-4 py-1 text-[13px] text-ink-700">{address}</span>}
            </div>
            <div className="relative">{children}</div>
        </div>
    );
}

/** The soft panel behind a design's photos, mixed from its own colour. */
export const panel = (colour: string): CSSProperties => ({ backgroundColor: `color-mix(in oklab, ${colour} 24%, #fff)` });
