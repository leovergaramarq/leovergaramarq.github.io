import { en, type Messages } from "./en";
import { es } from "./es";
import type { Locale } from "../lib/types";

export function messagesFor(locale: Locale): Messages {
  return locale === "es" ? es : en;
}

export { en, es };
