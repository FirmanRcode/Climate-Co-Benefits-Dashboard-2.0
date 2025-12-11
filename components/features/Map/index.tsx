"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";

export default function Map() {
    const MapComponent = useMemo(() => dynamic(
        () => import("./MapComponent"),
        {
            loading: () => <div className="h-[500px] w-full bg-secondary/50 animate-pulse rounded-xl flex items-center justify-center text-muted-foreground">Loading Map Engine...</div>,
            ssr: false
        }
    ), []);

    return <MapComponent />;
}
