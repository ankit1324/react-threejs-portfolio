// Gemini "Ask AI" helpers, kept out of the UI so they can be unit tested.

export const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
export const askAiSystemPrompt = `
You are Ankit Chaudhary's portfolio assistant.
Respond in 3-5 concise sentences.
Anchor replies to Ankit's strengths: React, React Native, TypeScript, Node.js, Three.js, AWS, and delivery-focused engineering.
If asked about collaboration, suggest contacting through the portfolio contact section or LinkedIn.
If information is not available in portfolio context, say that clearly and offer a practical next step.
`;

// `context` is optional portfolio facts placed after the system prompt.
export const buildGeminiPrompt = (question, historyMessages = [], context = "") => {
  const recentHistory = historyMessages
    .slice(-8)
    .map((message) => {
      const speaker = message.role === "assistant" ? "Assistant" : "User";
      return `${speaker}: ${message.text}`;
    })
    .join("\n\n");

  return `${askAiSystemPrompt}
${context ? `\nPortfolio facts:\n${context}\n` : ""}
${recentHistory ? `Conversation so far:\n${recentHistory}\n\n` : ""}User: ${question}
Assistant:`;
};

export const fetchAskAiResponse = async (apiKey, question, historyMessages = [], context = "") => {
  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: buildGeminiPrompt(question, historyMessages, context) }],
        },
      ],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 300,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || "Unable to reach Gemini right now.");
  }

  const data = await response.json();
  return (
    data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text)
      .join("\n")
      .trim() || "Gemini returned an empty response."
  );
};

export const MISSING_API_KEY_MESSAGE =
  "AI key missing. Add VITE_GEMINI_API_KEY to your .env file.";

// Returns the user-facing error when no API key is configured, otherwise null.
export const getMissingApiKeyError = (apiKey) =>
  apiKey ? null : MISSING_API_KEY_MESSAGE;
