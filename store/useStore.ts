import { create } from 'zustand';
import { ClimateData } from '@/types';

interface AppState {
    data: ClimateData[];
    filteredData: ClimateData[];
    isLoading: boolean;
    selectedYear: number;
    isPlaying: boolean;
    setData: (data: ClimateData[]) => void;
    setFilteredData: (data: ClimateData[]) => void;
    setYear: (year: number) => void;
    setIsPlaying: (isPlaying: boolean) => void;
    setIsLoading: (isLoading: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
    data: [],
    filteredData: [],
    isLoading: true,
    selectedYear: 2025,
    isPlaying: false,
    setData: (data) => set({ data }),
    setFilteredData: (filteredData) => set({ filteredData }),
    setYear: (year) => set({ selectedYear: year }),
    setIsPlaying: (isPlaying) => set({ isPlaying }),
    setIsLoading: (isLoading) => set({ isLoading }),
}));
