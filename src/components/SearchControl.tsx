"use client";

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";

interface SearchControlProps {
  setMarkerPosition: (position: [number, number]) => void;
  updateAddress: (lat: number, lon: number) => void; // <-- MATCHES YOUR Form.tsx
}

export default function SearchControl({
  setMarkerPosition,
  updateAddress,
}: SearchControlProps) {
  const map = useMap();

  useEffect(() => {
    const provider = new OpenStreetMapProvider({
      params: { countrycodes: "PK" }, // LIMIT SEARCH TO PAKISTAN
    });

    const searchControl = new (GeoSearchControl as any)({
      provider,
      style: "bar",
      autoClose: true,
      showMarker: false,
      showPopup: false,
      keepResult: true,
    });

    map.addControl(searchControl);

    map.on("geosearch/showlocation", (result: any) => {
      const { x, y } = result.location;

      // Update marker position
      setMarkerPosition([y, x]);

      // Send latitude + longitude to parent
      updateAddress(y, x);

      // Move map smoothly
      map.flyTo([y, x], 18);
    });

    return () => {
      map.removeControl(searchControl);
    };
  }, [map, setMarkerPosition, updateAddress]);

  return null;
}
