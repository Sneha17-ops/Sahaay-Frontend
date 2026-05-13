"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const icons = {
  hospital: '🏥',
  police: '🚓',
  fire_station: '🚒',
};

export default function NearbyMap({ location, places }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!location || !mapRef.current) return;
    
    let L;
    let map;

    const initMap = async () => {
      const leaflet = await import("leaflet");
      L = leaflet.default;
      require("leaflet/dist/leaflet.css");

      if (mapInstanceRef.current) {
        // If map already exists, don't re-initialize
        return;
      }

      map = L.map(mapRef.current).setView([location.lat, location.lng], 14);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png").addTo(map);

      // User location marker
      const userIcon = L.divIcon({
        html: '<div style="width:14px;height:14px;background:#3b82f6;border-radius:50%;border:2px solid white;box-shadow:0 0 12px rgba(59,130,246,0.8);"></div>',
        className: "",
        iconSize: [14, 14],
      });
      L.marker([location.lat, location.lng], { icon: userIcon }).addTo(map).bindPopup("You are here");

      updateMarkers(L, map);
    };

    const updateMarkers = (L, map) => {
      // Clear existing markers
      markersRef.current.forEach(m => map.removeLayer(m));
      markersRef.current = [];

      // Add new markers
      places.forEach((p) => {
        const placeIcon = L.divIcon({
          html: `<div style="font-size:26px;line-height:1;">${icons[p.type] || '📍'}</div>`,
          className: "",
          iconSize: [30, 30],
        });
        const marker = L.marker([p.lat, p.lng], { icon: placeIcon })
          .addTo(map)
          .bindPopup(`<b>${p.name}</b><br/>${p.distance} km away`);
        markersRef.current.push(marker);
      });
    };

    if (!mapInstanceRef.current) {
      initMap();
    } else {
      import("leaflet").then(leaflet => {
        updateMarkers(leaflet.default, mapInstanceRef.current);
      });
    }

    return () => {
      // We only remove the map if the component unmounts, not on every dependency change
    };
  }, [location, places]);

  // Handle unmount cleanup separately
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} className="w-full h-full z-0" />;
}
