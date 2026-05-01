"use server";

import { withFallback } from "./fallback";

export async function translateText(text: string, targetLanguage: string) {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;

  if (targetLanguage === "en") return { data: text, source: "mock" as const };

  return withFallback(
    async () => {
      if (!apiKey) throw new Error("Missing Translate API Key");
      const response = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: text, target: targetLanguage, source: "en" })
      });
      if (!response.ok) throw new Error("Translate API Error");
      const data = await response.json();
      return data.data.translations[0].translatedText;
    },
    `[${targetLanguage}] ${text}`, // Mock translation just prefixes the lang code
    !apiKey
  );
}
