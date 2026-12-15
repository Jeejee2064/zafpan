import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { es } from "./es";
import type { Dict } from "./types";
export const dict: Record<Locale, Dict> = { en, es };
export const getDict = (l: Locale) => dict[l];
export type { Dict } from "./types";
