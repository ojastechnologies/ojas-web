"use client";
import { useEffect, useRef, useState } from "react";

/** A live sample drawn at the width of a real screen and made smaller to fit, so nothing in it is squeezed. */
export function SampleFrame({ src, title, width, ratio, reloadOn = "", still = false }: { src: string; title: string; width: number; ratio: number; reloadOn?: string; still?: boolean }) {
    const box = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);
    useEffect(() => {
        const el = box.current;
        if (!el) return;
        const seen = new ResizeObserver(() => setScale(el.clientWidth / width));
        seen.observe(el);
        return () => seen.disconnect();
    }, [width]);
    return (
        <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: `1 / ${ratio}` }}>
            {scale > 0 && (
                <iframe
                    key={src + reloadOn}
                    src={src}
                    title={title}
                    tabIndex={still ? -1 : undefined}
                    className={`absolute left-0 top-0 origin-top-left border-0 ${still ? "pointer-events-none" : ""}`}
                    style={{ width, height: width * ratio, transform: `scale(${scale})` }}
                />
            )}
        </div>
    );
}
