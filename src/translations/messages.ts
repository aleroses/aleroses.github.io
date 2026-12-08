import enJson from "./en.json";
import esJson from "./es.json";

export const dictionaries = {
  en: enJson.en,
  es: esJson.es satisfies typeof enJson.en,
};

// keyof typeof dictionaries equivale a: "en" | "es"
export type Language = keyof typeof dictionaries;
