import { describe, expect, it } from "vitest";
import { addFavourite, ingredientsFor, mealsUrl, recipeQueryError, type Meal } from "@/api/recipes";
const meal: Meal = { idMeal: "1", strMeal: "Pasta", strMealThumb: "https://example.com/pasta.jpg" };
describe("Recipe finder", () => {
  it("searches by dish name and safely encodes it", () => {
    expect(mealsUrl("mac & cheese")).toContain("s=mac%20%26%20cheese");
  });
  it("requires a dish name", () => {
    expect(recipeQueryError("  ")).toBe("Type a dish name to search.");
    expect(recipeQueryError("a")).not.toBeNull();
    expect(recipeQueryError("Pasta")).toBeNull();
  });
  it("saves each favourite once", () => {
    expect(addFavourite([meal], meal)).toEqual([meal]);
    expect(addFavourite([], meal)).toEqual([meal]);
  });
  it("includes only actual ingredients with their measurements", () => {
    expect(
      ingredientsFor({
        ...meal,
        strIngredient1: " Pasta ",
        strMeasure1: "200g",
        strIngredient2: " ",
      }),
    ).toEqual([{ name: "Pasta", measure: "200g" }]);
  });
});
