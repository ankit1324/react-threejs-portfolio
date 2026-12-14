// Vercel function behind the Ask AI form: POST /api/ask with { question, history }.
// Set GEMINI_API_KEY (and optionally GEMINI_MODEL) in the Vercel project's environment
// variables. Never prefix them with VITE_, which would put them in the browser bundle.
import { handleAsk } from "./_lib/ask.js";

export default function handler(req, res) {
  return handleAsk(req, res, process.env);
}
