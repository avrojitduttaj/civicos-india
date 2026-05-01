"use server";

import { withFallback } from "./fallback";
import { mockAiResponses, mockCivicData } from "./mockData";

export async function askCiviBot(question: string) {
  const apiKey = process.env.GEMINI_API_KEY;

  return withFallback(
    async () => {
      if (!apiKey) throw new Error("Missing Gemini API Key");
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: "You are an Indian civic tech assistant. Keep it short. " + question }] }] })
      });
      if (!response.ok) throw new Error("Gemini API Error");
      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    },
    mockAiResponses[Object.keys(mockAiResponses).find(k => question.toLowerCase().includes(k.toLowerCase().replace("?", ""))) || "default"],
    !apiKey
  );
}

export async function getCivicData(zip: string) {
  // In a real scenario, this might call Google Civic API or a local Indian civic database.
  // We'll wrap it in fallback logic to simulate real API architecture.
  return withFallback(
    async () => {
      // Simulate real API failure/absence, we'll just fall back to mock data
      throw new Error("No real Indian civic API configured yet.");
    },
    mockCivicData,
    true // Force mock for civic data since there is no single live API for India yet
  );
}
