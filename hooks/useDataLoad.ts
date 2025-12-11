"use client";

import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { useStore } from '@/store/useStore';
import { ClimateData } from '@/types';

export function useDataLoad() {
    const setData = useStore((state) => state.setData);
    const setIsLoading = useStore((state) => state.setIsLoading);
    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setIsLoading(true);

        Papa.parse<ClimateData>('/Level_3.csv', {
            download: true, // Let Papa handle the fetch for better streaming/worker support
            header: true,
            delimiter: ";",
            dynamicTyping: true,
            worker: true, // Use a web worker to avoid freezing the main thread
            skipEmptyLines: true,
            step: (row) => {
                // Optional: if we wanted to process row by row. 
                // But for Zustand store we usually want the whole blob.
                // Step slows it down. We'll use complete.
            },
            complete: (results) => {
                console.log("Data loaded:", results.data.length, "rows");
                // Simple validation
                if (results.data.length > 0 && !results.data[0].small_area) {
                    console.warn("Unexpected data format", results.data[0]);
                }
                setData(results.data);
                setIsLoading(false);
            },
            error: (err: Error) => {
                console.error(err);
                setError(err.message);
                setIsLoading(false);
            }
        });
    }, [setData, setIsLoading]);

    return { error };
}
