// Browser side of Ask AI. The Gemini key, the prompt and the portfolio facts live in the
// /api/ask function (api/_lib/ask.js), so nothing secret ships in the page.

export const ASK_ENDPOINT = "/api/ask";
const ASK_TIMEOUT_MS = 30_000;

export class AskAiError extends Error {
  constructor(message, { offline = false } = {}) {
    super(message);
    this.name = "AskAiError";
    // True when the server has no Gemini key configured.
    this.offline = offline;
  }
}

// `historyMessages` is [{ role: "user" | "assistant", text }], oldest first.
export const fetchAskAiResponse = async (question, historyMessages = []) => {
  let response;
  try {
    response = await fetch(ASK_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history: historyMessages.slice(-8) }),
      signal: typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(ASK_TIMEOUT_MS) : undefined,
    });
  } catch (error) {
    throw new AskAiError(
      error?.name === "TimeoutError" ? "The AI desk took too long to answer." : "Couldn't reach the AI desk.",
    );
  }

  const data = await response.json().catch(() => null);
  if (response.ok && typeof data?.answer === "string" && data.answer) return data.answer;
  throw new AskAiError(data?.error || "The AI desk couldn't answer just now.", {
    offline: response.status === 503,
  });
};
