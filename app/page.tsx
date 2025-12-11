"use client";

import { useDataLoad } from "@/hooks/useDataLoad";
import CinematicIntro from "@/components/features/CinematicIntro";
import MetricsCards from "@/components/features/MetricsCards";
import TimeSlider from "@/components/features/TimeSlider";
import DataPlayground from "@/components/features/DataPlayground";
import Map from "@/components/features/Map"; // Dynamic import reference
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  // Intro state
  const [introComplete, setIntroComplete] = useState(false);
  const { error } = useDataLoad();

  return (
    <main className="min-h-screen relative bg-background text-foreground selection:bg-teal-500/30">
      <AnimatePresence>
        {!introComplete && (
          <CinematicIntro onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* Main Dashboard Content - Fades in after intro */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className="container mx-auto p-4 md:p-8"
      >
        <header className="mb-8 border-b border-border/40 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                Climate Co-Benefits
              </h1>
              <p className="text-muted-foreground mt-2 max-w-2xl">
                Economic and Health Impact Visualization (2025-2050)
              </p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-900/30 text-teal-400 text-xs border border-teal-800">
                v2.0 Production Build
              </span>
            </div>
          </div>
        </header>

        {error && (
          <div className="bg-destructive/20 text-destructive p-4 rounded-md border border-destructive/50 mb-6">
            Error loading data: {error}
          </div>
        )}

        {/* Top Metrics Row */}
        <MetricsCards />

        {/* Time Control */}
        <TimeSlider />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-1 shadow-lg shadow-teal-900/5 h-full">
              <Map />
            </div>
          </div>

          {/* Charts Section */}
          <div className="lg:col-span-1">
            <DataPlayground />
          </div>
        </div>
      </motion.div>
    </main>
  );
}
