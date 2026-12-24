import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { addFavourite, type Meal } from "@/api/recipes";
interface RecipesValue {
  meals: Meal[];
  ready: boolean;
  toggle: (meal: Meal) => void;
  clear: () => void;
  isSaved: (id: string) => boolean;
}
const RecipesContext = createContext<RecipesValue | null>(null);
export function RecipesProvider({ children }: { children: ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem("savor.favourites") ?? "[]");
      if (Array.isArray(stored))
        setMeals(
          stored.filter(
            (m): m is Meal =>
              m !== null &&
              typeof m === "object" &&
              typeof m.idMeal === "string" &&
              typeof m.strMeal === "string" &&
              typeof m.strMealThumb === "string",
          ),
        );
    } catch {
      /* Keep an empty collection if storage is unavailable. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("savor.favourites", JSON.stringify(meals));
      } catch {
        /* Favourites still work for this visit. */
      }
    }
  }, [meals, ready]);
  return (
    <RecipesContext.Provider
      value={{
        meals,
        ready,
        toggle: (meal) =>
          setMeals((current) =>
            current.some((m) => m.idMeal === meal.idMeal)
              ? current.filter((m) => m.idMeal !== meal.idMeal)
              : addFavourite(current, meal),
          ),
        clear: () => setMeals([]),
        isSaved: (id) => meals.some((m) => m.idMeal === id),
      }}
    >
      {children}
    </RecipesContext.Provider>
  );
}
export function useRecipes() {
  const value = useContext(RecipesContext);
  if (!value) throw new Error("RecipesProvider is required");
  return value;
}
