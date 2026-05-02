"use client";

import { useEffect, useRef } from "react";
import type { Location } from "@/types";

interface PropertyMapProps {
  locations: Location[];
}

const markerColors = ["#047857", "#0369A1", "#6D28D9", "#B45309", "#BE185D"];

export default function PropertyMap({ locations }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<{ remove: () => void } | null>(null);

  useEffect(() => {
    const mapElement = mapRef.current;

    if (!mapElement) {
      return;
    }

    let isCancelled = false;

    const loadMap = async () => {
      const L = await import("leaflet");

      if (!mapElement || isCancelled) {
        return;
      }

      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }

      // Leaflet stores an internal id on the container. In dev with strict mode
      // and fast refresh, clearing it prevents duplicate initialization errors.
      delete (mapElement as HTMLDivElement & { _leaflet_id?: number })
        ._leaflet_id;

      const map = L.map(mapElement, {
        center: [-6.3, 106.85],
        zoom: 9,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      locations.forEach((location, index) => {
        L.circleMarker([location.latitude, location.longitude], {
          radius: 10,
          color: "#ffffff",
          weight: 2,
          fillColor: markerColors[index % markerColors.length],
          fillOpacity: 0.95,
        })
          .addTo(map)
          .bindPopup(
            `<div style="min-width:180px"><strong>${location.area}</strong><p style="margin:4px 0 0;color:#475569;font-size:14px;">${location.highlights[0]}</p></div>`
          );
      });

      leafletMapRef.current = map;
    };

    void loadMap();

    return () => {
      isCancelled = true;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
      delete (mapElement as HTMLDivElement & { _leaflet_id?: number })
        ._leaflet_id;
    };
  }, [locations]);

  return (
    <div
      className="relative z-0 overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
      role="img"
      aria-label="Peta lokasi properti Virello di Jabodetabek"
    >
      <div ref={mapRef} className="h-72 w-full md:h-96" />
    </div>
  );
}
