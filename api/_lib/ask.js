// Server side of the Ask AI form. It checks the question, adds the portfolio facts and calls
// Gemini with a key that stays on the server. Used by api/ask.js on Vercel and by the
// ask-api plugin in vite.config.js for `npm run dev` and `npm run preview`.
// (Files under api/_lib are not deployed as functions of their own.)

import { buildPortfolioContext } from "../../src/constants/drawingSet.js";

const DEFAULT_MODEL = "gemini-2.5-flash";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const GEMINI_TIMEOUT_MS = 20_000;
export const MAX_QUESTION_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 8;
const MAX_HISTORY_TEXT = 1_500;
const MAX_BODY_CHARS = 20_000;

const SYSTEM_PROMPT = `You are Ankit Chaudhary's portfolio assistant.
Respond in 3-5 concise sentences.
Anchor replies to Ankit's strengths: React, React Native, TypeScript, Node.js, Three.js, AWS, and delivery-focused engineering.
If asked about collaboration, suggest contacting through the portfolio contact section or LinkedIn.
If information is not available in the portfolio facts, say that clearly and offer a practical next step.
Only answer questions about Ankit and his work; politely decline anything else.`;

let portfolioFacts;
const getPortfolioFacts = () => (portfolioFacts ??= buildPortfolioContext());

const send = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
};

// Vercel parses JSON bodies into req.body; the Vite dev server leaves the stream unread.
const readJson = async (req) => {
  const { body } = req;
  if (body !== undefined && body !== null && body !== "") {
    if (typeof body === "string") return JSON.parse(body);
    if (Buffer.isBuffer(body)) return JSON.parse(body.toString("utf8"));
    return body;
  }
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > MAX_BODY_CHARS) throw new Error("Request body too large");
  }
  return raw ? JSON.parse(raw) : {};
};

// Browsers send Origin on POST. Refusing other sites keeps them from spending the key's quota;
// requests with no Origin (curl, server to server) are let through.
const isSameOrigin = (req) => {
  const { origin } = req.headers;
  if (!origin) return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
};

// Earlier turns from the browser, as alternating user/model turns that end on a model reply.
const toGeminiHistory = (history) => {
  if (!Array.isArray(history)) return [];
  const turns = [];
  for (const message of history.slice(-MAX_HISTORY_MESSAGES)) {
    if (typeof message?.text !== "string" || !message.text.trim()) continue;
    const role = message.role === "assistant" ? "model" : message.role === "user" ? "user" : null;
    const expected = turns.length % 2 === 0 ? "user" : "model";
    if (role !== expected) continue;
    turns.push({ role, parts: [{ text: message.text.trim().slice(0, MAX_HISTORY_TEXT) }] });
  }
  if (turns.length % 2 === 1) turns.pop();
  return turns;
};

const askGemini = async ({ apiKey, model, question, history }) => {
  const generationConfig = { temperature: 0.6, maxOutputTokens: 400 };
  // 2.5 Flash models think by default, and thinking tokens come out of maxOutputTokens.
  if (/^gemini-2\.5-flash/.test(model)) generationConfig.thinkingConfig = { thinkingBudget: 0 };

  const response = await fetch(`${GEMINI_URL}/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: `${SYSTEM_PROMPT}\n\nPortfolio facts:\n${getPortfolioFacts()}` }] },
      contents: [...history, { role: "user", parts: [{ text: question }] }],
      generationConfig,
    }),
    signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`Gemini ${response.status} ${data?.error?.status ?? ""}: ${data?.error?.message ?? "no error body"}`);
  }
  const answer = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
  if (!answer) {
    const reason = data?.promptFeedback?.blockReason ?? data?.candidates?.[0]?.finishReason ?? "unknown";
    throw new Error(`Gemini returned no text (${reason})`);
  }
  return answer;
};

// `env` holds GEMINI_API_KEY and, optionally, GEMINI_MODEL.
export const handleAsk = async (req, res, env = process.env) => {
  try {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return send(res, 405, { error: "Use POST." });
    }
    if (!isSameOrigin(req)) return send(res, 403, { error: "Ask from the portfolio page." });

    let body;
    try {
      body = await readJson(req);
    } catch {
      return send(res, 400, { error: "Send the question as JSON." });
    }
    const question = typeof body?.question === "string" ? body.question.trim() : "";
    if (!question) return send(res, 400, { error: "Type a question first." });
    if (question.length > MAX_QUESTION_LENGTH) {
      return send(res, 413, { error: `Keep the question under ${MAX_QUESTION_LENGTH} characters.` });
    }

    const apiKey = env.GEMINI_API_KEY;
    if (!apiKey) return send(res, 503, { error: "The AI desk is offline right now." });

    const answer = await askGemini({
      apiKey,
      model: env.GEMINI_MODEL || DEFAULT_MODEL,
      question,
      history: toGeminiHistory(body.history),
    });
    return send(res, 200, { answer });
  } catch (error) {
    // Details go to the function log; visitors get a plain sentence.
    console.error("[api/ask]", error?.message ?? error);
    if (res.headersSent) return res.end();
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    return send(res, timedOut ? 504 : 502, {
      error: timedOut ? "The AI desk took too long to answer." : "The AI desk couldn't answer just now.",
    });
  }
};
