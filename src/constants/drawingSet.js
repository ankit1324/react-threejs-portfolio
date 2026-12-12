// Content for the "drawing set" home page (rev 2).
// Experience, education and certificates come from ./index.js so there is one source of truth.

import { education, experiences, extracurricular } from "./index";

export const ISSUE = {
  rev: "2",
  issued: "12.12.2026",
};

export const CONTACT = {
  email: "ankitdx245@gmail.com",
  github: "https://github.com/ankit1324",
  linkedin: "https://www.linkedin.com/in/ankitchaudhary1324/",
};

export const RFI_PHRASES = [
  "What is ArchIt built with?",
  "How does claude-delegate gate a merge?",
  "What did you ship this year?",
  "Ask anything — a project, the stack, how I work…",
];

export const RFI_FALLBACK_PLACEHOLDER = RFI_PHRASES[RFI_PHRASES.length - 1];

export const TYPICAL_RFIS = [
  "What’s ArchIt?",
  "What’s your stack?",
  "Where have you worked?",
];

export const KEYNOTES = [
  "React Native & full-stack engineer",
  "Works with founders and teams who want speed without mess",
  "Ships end to end: UX → API → deploy → iterate",
];

export const FEATURED = {
  name: "ArchIt",
  sheet: "DETAIL 1 / A-101 · WEB APP · LIVE",
  dimension: "BROWSER · NEXT.JS APP",
  summary: "Find property on a 3D map, then design the house on it — in your browser.",
  notes: [
    "3D property map on MapLibre",
    "House editor in Three.js",
    "Auth by Clerk, payments by Razorpay",
    "Next.js + TypeScript",
  ],
  redline: "new — maps + 3D in one tab",
  link: { label: "OPEN LIVE ↗", href: "https://archit.chaudharyankit.in" },
};

// `drawing` picks the line drawing rendered in each detail (see Drawings.jsx).
export const DETAILS = [
  {
    name: "Cuewell",
    sheet: "DETAIL 2 / A-102 · DESKTOP",
    drawing: "cuewell",
    summary:
      "AI interview practice and prep app for macOS, Windows and Linux, with checksummed releases and an auto-update feed.",
    link: { label: "DOWNLOAD ↗", href: "https://cuewell.chaudharyankit.in" },
  },
  {
    name: "EchoFrame",
    sheet: "DETAIL 3 / A-103 · ANDROID",
    drawing: "echoframe",
    summary:
      "Captures a screenshot with its source app and URL, reads it on-device with ML Kit and files it as a searchable note. No network access at all.",
    link: { label: "SOURCE ↗", href: "https://github.com/ankit1324/echoframe" },
  },
  {
    name: "claude-delegate",
    sheet: "DETAIL 4 / A-104 · DEV TOOLING — SCHEMATIC",
    drawing: "schematic",
    summary:
      "A Claude Code skill that hands read-heavy and mechanical work to local agent CLIs in isolated git worktrees, then gates the result before merge.",
    link: { label: "SOURCE ↗", href: "https://github.com/ankit1324/claude-delegate" },
  },
  {
    name: "game-to-browser",
    sheet: "DETAIL 5 / A-105 · WEBASSEMBLY",
    drawing: "wasm",
    summary:
      "Prince of Persia and Endless Sky compiled to WebAssembly — playable in a tab, nothing to install.",
    link: { label: "PLAY ↗", href: "https://ankit1324.github.io/game-to-browser/" },
  },
];

// Dates are each repository's first push (MM.YYYY).
export const REVISIONS = [
  { rev: "2", date: "11.2026", name: "Cuewell", href: "https://cuewell.chaudharyankit.in", note: "AI interview practice, desktop" },
  { rev: "2", date: "10.2026", name: "game-to-browser", href: "https://ankit1324.github.io/game-to-browser/", note: "Native games compiled to WebAssembly" },
  { rev: "2", date: "09.2026", name: "claude-delegate", href: "https://github.com/ankit1324/claude-delegate", note: "Agent offload skill with a merge gate" },
  { rev: "2", date: "08.2026", name: "EchoFrame", href: "https://github.com/ankit1324/echoframe", note: "On-device screenshot notes, Android" },
  { rev: "2", date: "07.2026", name: "ArchIt", href: "https://archit.chaudharyankit.in", note: "3D property map + in-browser house designer" },
  { rev: "1", date: "02.2026", name: "Vibe", href: "https://github.com/ankit1324/React-nativ-socail-media-NustJs", note: "Social app · Expo + NestJS, Socket.io chat, S3 media" },
  { rev: "1", date: "11.2024", name: "FlixBus Price Finder", href: "https://github.com/ankit1324/Flixbus-Monthly-Price-Finder", note: "Month of bus fares scraped to Excel · Node.js" },
  { rev: "1", date: "04.2024", name: "YouTube Retouch", href: "https://youtube-retouch.vercel.app/", note: "Playback, polled live chat, nested comments · Redux" },
  { rev: "1", date: "03.2024", name: "Tasty-Tornado", href: "https://tasty-torando-ten.vercel.app/", note: "Restaurant search on the live Swiggy API · React" },
];

export const MATERIALS = [
  { code: "M-01", name: "React Native · Expo", type: "Mobile", usedIn: "Vibe" },
  { code: "M-02", name: "Kotlin · ML Kit", type: "Android, on-device ML", usedIn: "EchoFrame" },
  { code: "M-03", name: "Next.js · TypeScript", type: "Web", usedIn: "ArchIt" },
  { code: "M-04", name: "Three.js · MapLibre", type: "3D & maps", usedIn: "ArchIt" },
  { code: "M-05", name: "React · Redux Toolkit · Tailwind", type: "Web", usedIn: "Paramotor web apps, YouTube Retouch, Tasty-Tornado" },
  { code: "M-06", name: "Node.js · NestJS", type: "Backend", usedIn: "Vibe, FlixBus Price Finder" },
  { code: "M-07", name: "AWS · GitHub Actions", type: "Cloud & CI/CD", usedIn: "Paramotor (EC2, deploy pipelines), Vibe (S3)" },
  { code: "M-08", name: "Clerk · Razorpay", type: "Auth & payments", usedIn: "ArchIt" },
  { code: "M-09", name: "WebAssembly", type: "Native → web", usedIn: "game-to-browser" },
  { code: "M-10", name: "AI agents · Claude Code", type: "Tooling", usedIn: "claude-delegate, Cuewell" },
];

export const GENERAL_NOTES = ["mobile, web & cloud: idea to production"];

// Certificates shown on A-300, by title, in this order, with the short stamp labels.
const RECORD_CERTIFICATES = [
  { title: "Developing Front-End Apps with React", issuer: "IBM", subject: "React" },
  { title: "DGCA Certified Category 1 RotorcraftPilot Licence", issuer: "DGCA", subject: "Rotorcraft pilot" },
  {
    title: "Oracle Cloud Data Management 2023 Foundations Associate (1Z0-1105-23)",
    issuer: "Oracle",
    subject: "Cloud data mgmt",
  },
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// "Nov. 2024" -> 2024.833, the start of that month. With `isEnd` it returns the end of the month,
// or of the year for a bare year, so "2020 - 2024" covers all of 2024.
export const parseMonthYear = (text = "", isEnd = false) => {
  const year = text.match(/\b(?:19|20)\d{2}\b/);
  if (!year) return null;
  const month = MONTHS.findIndex((name) => new RegExp(`\\b${name}`, "i").test(text));
  const index = month === -1 ? (isEnd ? 12 : 0) : month + (isEnd ? 1 : 0);
  return Number(year[0]) + index / 12;
};

// "Sep. 2020 - Feb. 2021" -> { start: 2020.667, end: 2021.167 }; "... - Present" -> end: null.
export const parseDateRange = (text = "") => {
  const [from = "", to = ""] = text.split(/\s*[-–—]\s*/);
  const present = /present|now/i.test(to);
  return {
    start: parseMonthYear(from),
    end: present ? null : parseMonthYear(to || from, true),
  };
};

// First sentence of a bullet, without a leading "Label:" such as "Program Credibility:".
const firstSentence = (text = "") => {
  const plain = text.replace(/^[A-Z][\w &/-]{2,30}:\s*/, "");
  const end = plain.indexOf(". ");
  return end === -1 ? plain : plain.slice(0, end + 1);
};

const tidy = (text = "") => text.replace(/\s+/g, " ").trim();

const splitTitle = (title = "") => {
  const [role, company] = title.split(" - ").map((part) => part.trim());
  return { role, company: company || "" };
};

// Builds the A-300 rows: jobs (01 xx), education (02 xx), certificates (03 xx).
// Jobs and the degree carry `start`/`end` as fractional years (end null = present) for the timeline.
export const buildRecord = (jobs = experiences, schools = education, certs = extracurricular) => {
  const rows = [];

  jobs.forEach((job, index) => {
    const { role, company } = splitTitle(job.title);
    rows.push({
      code: `01 ${String((index + 1) * 10).padStart(2, "0")}`,
      title: company ? `${role} — ${company}` : role,
      detail: `${job.date} · ${firstSentence(job.points?.[0])}`,
      kind: "job",
      role,
      org: company,
      date: job.date,
      ...parseDateRange(job.date),
    });
  });

  const degree = schools[0];
  if (degree) {
    rows.push({
      code: "02 10",
      title: `${degree.title} — ${degree.company_name}`,
      detail: degree.date,
      kind: "degree",
      role: degree.title,
      org: degree.company_name,
      date: degree.date,
      ...parseDateRange(degree.date),
    });
  }

  RECORD_CERTIFICATES.map((stamp) => ({ ...stamp, cert: certs.find((cert) => cert.title === stamp.title) }))
    .filter((stamp) => stamp.cert)
    .forEach(({ cert, issuer, subject }, index) => {
      const issued = cert.date.replace(/^Issued:\s*/, "");
      rows.push({
        code: `03 ${String((index + 1) * 10).padStart(2, "0")}`,
        title: cert.title,
        detail: tidy(`${cert.type} · ${issued}`),
        href: cert.credential,
        kind: "cert",
        issuer,
        subject,
        year: Math.floor(parseMonthYear(issued)) || null,
      });
    });

  return rows;
};

// Plain-text facts handed to the Ask AI prompt so answers cover the rev 2 projects.
export const buildPortfolioContext = () => {
  const projects = [
    `${FEATURED.name}: ${FEATURED.summary} Built with ${FEATURED.notes.join("; ")}. Live at ${FEATURED.link.href}.`,
    ...DETAILS.map((detail) => `${detail.name}: ${detail.summary} Link: ${detail.link.href}.`),
    ...REVISIONS.filter((row) => row.rev === "1").map((row) => `${row.name} (${row.date}): ${row.note}.`),
  ];
  const stack = MATERIALS.map((m) => `${m.name} (${m.type}) — used in ${m.usedIn}`);
  const record = buildRecord().map((row) => `${row.title}: ${row.detail}`);

  return [
    "Ankit Chaudhary, software developer (React Native, full stack), based in Chandigarh, India.",
    `Projects:\n- ${projects.join("\n- ")}`,
    `Stack:\n- ${stack.join("\n- ")}`,
    `Experience, education, certificates:\n- ${record.join("\n- ")}`,
    `Contact: ${CONTACT.email}, ${CONTACT.linkedin}, ${CONTACT.github}.`,
  ].join("\n\n");
};
