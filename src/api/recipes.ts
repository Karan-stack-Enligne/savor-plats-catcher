export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strSource?: string | null;
  strYoutube?: string | null;
  [key: string]: string | null | undefined;
}
export interface MealResponse {
  meals: Meal[] | null;
}
const BASE = "https://www.themealdb.com/api/json/v1/1";
export function mealsUrl(query = "", category = "") {
  return category
    ? `${BASE}/filter.php?c=${encodeURIComponent(category)}`
    : `${BASE}/search.php?s=${encodeURIComponent(query.trim())}`;
}
export function mealUrl(id: string) {
  return `${BASE}/lookup.php?i=${encodeURIComponent(id)}`;
}
export function ingredientsFor(meal: Meal) {
  return Array.from({ length: 20 }, (_, i) => ({
    name: meal[`strIngredient${i + 1}`]?.trim() ?? "",
    measure: meal[`strMeasure${i + 1}`]?.trim() ?? "",
  })).filter((item) => item.name !== "");
}
export function recipeQueryError(query: string): string | null {
  if (!query.trim()) return "Type a dish name to search.";
  if (query.trim().length < 2) return "Enter at least 2 characters.";
  return null;
}
export function addFavourite(meals: Meal[], meal: Meal): Meal[] {
  return meals.some((item) => item.idMeal === meal.idMeal) ? meals : [meal, ...meals];
}
export function recipeHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Savor` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Savor` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
