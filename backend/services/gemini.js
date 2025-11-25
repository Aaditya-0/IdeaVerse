// backend/services/gemini.js
import fetch from "node-fetch";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// 👇 change this if your AI Studio model ID is different
const GEMINI_MODEL = "gemini-2.5-flash";

export async function generateIdeaPlan(idea) {
    if (!GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing in .env");
    }

    const prompt = `
You are an expert startup mentor. Analyze this startup idea and generate a detailed business plan.

Idea: ${idea}

Return clearly labeled sections:
1. Idea Summary
2. Target Market & Problem
3. Market Size & Opportunity
4. Monetization & Revenue Streams
5. Required Investment (rough estimate, with breakdown)
6. Team & Resources Needed
7. Timeline (Phase-wise roadmap)
8. Major Risks & Challenges
9. Mitigation Strategies
10. Improvements / Extra Features
11. Final Verdict (short)
    `;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    const body = {
        contents: [
            {
                role: "user",
                parts: [{ text: prompt }]
            }
        ]
    };

    const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    const data = await resp.json();

    console.log("Gemini raw response:", JSON.stringify(data, null, 2));

    // If Google returns an error, surface it instead of "No response generated."
    if (data.error) {
        throw new Error(`Gemini API error: ${data.error.message || JSON.stringify(data.error)}`);
    }

    if (!data.candidates || !data.candidates.length) {
        return "The model did not return any candidates. Check your model ID, quota, or API key.";
    }

    // Safely extract all text parts
    const parts = data.candidates[0].content?.parts || [];
    const text = parts
        .map((p) => p.text || "")
        .join("\n")
        .trim();

    return text || "The model responded but did not include any text parts.";
}
