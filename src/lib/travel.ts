import type { TravelPlace } from '@/types/page';

export function validateTravelPlaces(places: TravelPlace[]): TravelPlace[] {
  const ids = new Set<string>();
  return places.map((place, index) => {
    if (!place.name?.trim() || !Number.isFinite(place.latitude) || !Number.isFinite(place.longitude)
      || Math.abs(place.latitude) > 90 || Math.abs(place.longitude) > 180) {
      throw new Error(`Invalid travel place at position ${index + 1}: provide a name and valid latitude/longitude.`);
    }
    const id = place.id || `place-${index + 1}`;
    if (ids.has(id)) throw new Error(`Duplicate travel place id: ${id}`);
    ids.add(id);
    return { ...place, id };
  });
}
