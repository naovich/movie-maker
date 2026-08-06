const shouldSkipValue = (value: unknown): boolean =>
  value === undefined || value === "unspecified" || value === "";

const hasEntries = (value: unknown): boolean =>
  value !== null && typeof value === "object" && Object.keys(value).length > 0;

export function cleanMediaData(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value
      .map(cleanMediaData)
      .filter(
        (item) =>
          item !== null &&
          !shouldSkipValue(item) &&
          (typeof item !== "object" || hasEntries(item)),
      );
  }

  if (value === null || typeof value !== "object") return value;

  const cleaned: Record<string, unknown> = {};
  for (const [key, nestedValue] of Object.entries(value)) {
    if (shouldSkipValue(nestedValue)) continue;

    if (nestedValue !== null && typeof nestedValue === "object") {
      const cleanedNested = cleanMediaData(nestedValue);
      if (hasEntries(cleanedNested)) cleaned[key] = cleanedNested;
    } else {
      cleaned[key] = nestedValue;
    }
  }

  return cleaned;
}
