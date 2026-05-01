"use server";

import { withFallback } from "./fallback";

export async function getDistanceMatrix(origins: string, destinations: string) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  return withFallback(
    async () => {
      if (!apiKey) throw new Error("Missing Maps API Key");
      const response = await fetch(`https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origins}&destinations=${destinations}&key=${apiKey}`);
      if (!response.ok) throw new Error("Maps API Error");
      const data = await response.json();
      return {
        distance: data.rows[0].elements[0].distance.text,
        duration: data.rows[0].elements[0].duration.text
      };
    },
    { distance: "1.2 km", duration: "5 mins" }, // Mock data
    !apiKey
  );
}
