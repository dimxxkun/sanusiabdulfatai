"use client";

import { useEffect, useState, useMemo } from "react";
import { throttle } from "@/lib/utils";

export function ReadingProgress() {
    const [progress, setProgress] = useState(0);

    const handleScroll = useMemo(
        () =>
            throttle(() => {
                const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrollPercent = (window.scrollY / scrollHeight) * 100;
                setProgress(Math.min(100, Math.max(0, scrollPercent)));
            }, 16),
        []
    );

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Initial calculation
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    return (
        <div className="fixed top-14 left-0 right-0 z-40 h-0.5 bg-border/30">
            <div
                className="h-full bg-gradient-to-r from-primary via-primary to-primary/60 transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Page reading progress"
            />
        </div>
    );
}
