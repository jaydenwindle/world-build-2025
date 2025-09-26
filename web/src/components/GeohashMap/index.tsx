'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import * as geohash from 'ngeohash';

// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
//   iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
//   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
// });

interface GeohashMapProps {
  geohashValue: string;
  height?: string;
  zoom?: number;
  className?: string;
}

export function GeohashMap({
  geohashValue,
  height = '300px',
  zoom = 13,
  className = ''
}: GeohashMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      const { latitude, longitude } = geohash.decode(geohashValue);
      const bounds = geohash.decode_bbox(geohashValue);

      const map = L.map(mapRef.current).setView([latitude, longitude], zoom);

      map.attributionControl.setPrefix(false)

      L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.{ext}', {
        minZoom: 0,
        maxZoom: 20,
        ext: 'png'
      }).addTo(map)

      const latRange = bounds[2] - bounds[0];
      const lonRange = bounds[3] - bounds[1];

      const latRadiusKm = (latRange / 2) * 111.32;
      const lonRadiusKm = (lonRange / 2) * 111.32 * Math.cos(latitude * Math.PI / 180);
      const radius = Math.max(latRadiusKm, lonRadiusKm) * 1000;

      const circle = L.circle([latitude, longitude], {
        color: '#3b82f6',
        fillColor: '#3b82f6',
        fillOpacity: 0.5,
        radius: radius
      }).addTo(map);

      // L.marker([latitude, longitude]).addTo(map)
      //   .bindPopup(`Geohash: ${geohashValue}<br>Lat: ${latitude.toFixed(6)}<br>Lng: ${longitude.toFixed(6)}`);

      map.fitBounds(circle.getBounds(), { padding: [20, 20] });

      mapInstanceRef.current = map;
    } catch (error) {
      console.error('Error creating map:', error);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [geohashValue, zoom]);

  return (
    <div
      ref={mapRef}
      style={{ height }}
      className={`w-full rounded-lg overflow-hidden ${className}`}
    />
  );
}
