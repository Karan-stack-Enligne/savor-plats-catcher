import { describe, expect, it } from "vitest";

import { validateCityQuery } from "@/lib/validation";

describe("city search validation", () => {
  it("rejects a search shorter than 2 letters", () => {
    expect(validateCityQuery("M")).toBe("Search must be at least 2 letters.");
    expect(validateCityQuery(" a ")).toBe("Search must be at least 2 letters.");
  });

  it("rejects an empty search", () => {
    expect(validateCityQuery("   ")).toBe("Type a city name to search.");
  });

  it("rejects numbers and symbols", () => {
    expect(validateCityQuery("12345")).not.toBeNull();
    expect(validateCityQuery("Paris!")).not.toBeNull();
  });

  it("accepts real city names, including accents and hyphens", () => {
    expect(validateCityQuery("Montreal")).toBeNull();
    expect(validateCityQuery("Saint-Jérôme")).toBeNull();
    expect(validateCityQuery("St. John's")).toBeNull();
    expect(validateCityQuery("Oz")).toBeNull();
  });
});
