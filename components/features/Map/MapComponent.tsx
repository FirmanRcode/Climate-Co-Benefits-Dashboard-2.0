"use client";

import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useStore } from "@/store/useStore";
import { useEffect } from "react";

function MapController({ selectedYear }: { selectedYear: number }) {
    // Logic to update map layers would go here
    return null;
}

export default function MapComponent() {
    const { data, selectedYear } = useStore();

    // Note: Without GeoJSON/Shapefiles matching 'small_area' codes, we cannot render the choropleth.
    // This component provides the infrastructure.

    return (
        <div className="h-[500px] w-full rounded-xl overflow-hidden border border-border relative z-0">
            <MapContainer
                center={[51.505, -0.09]} // Default to London Centre
                zoom={10}
                style={{ height: "100%", width: "100%" }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <MapController selectedYear={selectedYear} />

                <div className="absolute top-4 right-4 bg-black/80 p-4 rounded-md text-xs text-white z-[1000] pointer-events-none border border-teal-500/30">
                    <h4 className="font-bold mb-1 text-teal-400">Time-Travel Map</h4>
                    <p>Year: <span className="font-mono text-lg">{selectedYear}</span></p>
                    <p className="text-gray-400 mt-2">Data loaded: {data.length.toLocaleString()} rows</p>
                    <p className="text-red-400 italic mt-1 text-[10px]">GeoJSON boundaries required for polygons.</p>
                </div>
            </MapContainer>
        </div>
    );
}
