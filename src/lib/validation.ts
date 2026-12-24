/** Letters (any language), spaces, apostrophes, dots and hyphens: "Saint-Jérôme", "St. John's". */
const CITY_NAME_PATTERN = /^[\p{L}\s.'’-]+$/u;

/**
 * Validation rule of the search form.
 * Returns the message to show under the field, or null when the text is valid.
 */
export function validateCityQuery(input: string): string | null {
  const query = input.trim();
  if (query.length === 0) return "Type a city name to search.";
  if (!CITY_NAME_PATTERN.test(query)) return "Use letters only, for example “Montreal”.";
  const letterCount = query.replace(/[^\p{L}]/gu, "").length;
  if (letterCount < 2) return "Search must be at least 2 letters.";
  if (query.length > 60) return "That name is too long. Keep it under 60 characters.";
  return null;
}
