import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { Units } from "@/api/openMeteo";

const STORAGE_KEY = "nimbus.units";

interface SettingsValue {
  units: Units;
  setUnits: (units: Units) => void;
  /** "km/h" or "mph", matching the chosen units. */
  windUnit: string;
}

const SettingsContext = createContext<SettingsValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [units, setUnitsState] = useState<Units>("metric");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "imperial") setUnitsState("imperial");
    } catch {
      // Storage blocked: keep the default units.
    }
  }, []);

  const setUnits = useCallback((next: Units) => {
    setUnitsState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
  }, []);

  const value = useMemo<SettingsValue>(
    () => ({ units, setUnits, windUnit: units === "imperial" ? "mph" : "km/h" }),
    [units, setUnits],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsValue {
  const value = useContext(SettingsContext);
  if (!value) throw new Error("useSettings must be used inside SettingsProvider");
  return value;
}
