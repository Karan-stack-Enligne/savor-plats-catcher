import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { City } from "@/api/openMeteo";

const STORAGE_KEY = "nimbus.savedCities";

export interface SavedCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  admin1?: string;
  country?: string;
  /** When the city was saved, in milliseconds. Used to sort by "recently added". */
  savedAt: number;
}

interface SavedCitiesValue {
  cities: SavedCity[];
  /** False until localStorage has been read, so screens don't flash "nothing saved". */
  ready: boolean;
  isSaved: (cityId: number) => boolean;
  saveCity: (city: City) => void;
  removeCity: (cityId: number) => void;
  clearCities: () => void;
}

const SavedCitiesContext = createContext<SavedCitiesValue | null>(null);

function isSavedCity(value: unknown): value is SavedCity {
  if (typeof value !== "object" || value === null) return false;
  const city = value as Record<string, unknown>;
  return (
    typeof city["id"] === "number" &&
    typeof city["name"] === "string" &&
    typeof city["latitude"] === "number" &&
    typeof city["longitude"] === "number" &&
    typeof city["savedAt"] === "number"
  );
}

function readSavedCities(): SavedCity[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isSavedCity) : [];
  } catch {
    return [];
  }
}

export function SavedCitiesProvider({ children }: { children: ReactNode }) {
  const [cities, setCities] = useState<SavedCity[]>([]);
  const [ready, setReady] = useState(false);

  // Read once after the page opens (localStorage only exists in the browser).
  useEffect(() => {
    setCities(readSavedCities());
    setReady(true);
  }, []);

  // Write every change back, so the list survives a reload.
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
    } catch {
      // Storage can be full or blocked (private mode); the list still works for this visit.
    }
  }, [cities, ready]);

  const saveCity = useCallback((city: City) => {
    setCities((current) => {
      if (current.some((saved) => saved.id === city.id)) return current;
      const saved: SavedCity = {
        id: city.id,
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        savedAt: Date.now(),
        ...(city.admin1 ? { admin1: city.admin1 } : {}),
        ...(city.country ? { country: city.country } : {}),
      };
      return [saved, ...current];
    });
  }, []);

  const removeCity = useCallback((cityId: number) => {
    setCities((current) => current.filter((saved) => saved.id !== cityId));
  }, []);

  const clearCities = useCallback(() => setCities([]), []);

  const value = useMemo<SavedCitiesValue>(
    () => ({
      cities,
      ready,
      isSaved: (cityId) => cities.some((saved) => saved.id === cityId),
      saveCity,
      removeCity,
      clearCities,
    }),
    [cities, ready, saveCity, removeCity, clearCities],
  );

  return <SavedCitiesContext.Provider value={value}>{children}</SavedCitiesContext.Provider>;
}

export function useSavedCities(): SavedCitiesValue {
  const value = useContext(SavedCitiesContext);
  if (!value) throw new Error("useSavedCities must be used inside SavedCitiesProvider");
  return value;
}
