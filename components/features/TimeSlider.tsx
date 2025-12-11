"use client";

import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";

export default function TimeSlider() {
    const { selectedYear, setYear, isPlaying, setIsPlaying } = useStore();

    return (
        <div className="w-full bg-card/30 backdrop-blur-sm p-4 rounded-xl border border-border/50 mb-6 flex items-center space-x-4">
            <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-md text-white font-bold transition-colors"
            >
                {isPlaying ? "PAUSE" : "PLAY"}
            </button>

            <div className="flex-1 flex flex-col">
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>2025</span>
                    <span className="text-teal-400 font-bold text-lg">{selectedYear}</span>
                    <span>2050</span>
                </div>
                <input
                    type="range"
                    min="2025"
                    max="2050"
                    step="1"
                    value={selectedYear}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
            </div>
        </div>
    );
}
