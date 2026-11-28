import type { CSSProperties } from "react";

export function cssStyle(input: string): CSSProperties {
  const result: Record<string, string> = {};
  for (const declaration of input.split(";")) {
    const colon = declaration.indexOf(":");
    if (colon < 0) continue;
    const rawName = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (!rawName || !value) continue;
    const name = rawName.startsWith("--")
      ? rawName
      : rawName.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
    result[name] = value;
  }
  return result as CSSProperties;
}