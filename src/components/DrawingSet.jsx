import { useCallback, useMemo, useRef, useState } from "react";
import profilePhoto from "../assets/pfp.png";
import { RESUME } from "../constants/resume";
import {
  CONTACT,
  ISSUE,
  KEYNOTES,
  RFI_FALLBACK_PLACEHOLDER,
  RFI_PHRASES,
  TYPICAL_RFIS,
  buildPortfolioContext,
} from "../constants/drawingSet";
import { fetchAskAiResponse, getMissingApiKeyError } from "./askAi";
import {
  useCrosshair,
  useIstClock,
  usePrefersReducedMotion,
  useTypewriter,
  useXray,
} from "./drawingHooks";
import OpenSourceSheet from "./sheets/OpenSourceSheet";
import RecordSheet from "./sheets/RecordSheet";
import ResumeSheet from "./sheets/ResumeSheet";
import StackSheet from "./sheets/StackSheet";
import WorkSheet from "./sheets/WorkSheet";
import { External, RevTriangle } from "./sheets/shared";
import "./drawingSet.css";

const ZONES = ["1", "2", "3", "4", "5", "6", "7", "8"];

const ZoneStrip = ({ position }) => (
  <div className={`zones mono zones-${position}`} aria-hidden="true">
    {ZONES.map((zone) => (
      <span key={zone}>{zone}</span>
    ))}
  </div>
);

const pad = (n) => String(Math.max(0, Math.round(n))).padStart(4, "0");

const Crosshair = ({ cross }) => {
  if (!cross) return null;
  return (
    <>
      <div className="cross-v" aria-hidden="true" style={{ left: cross.x }} />
      <div className="cross-h" aria-hidden="true" style={{ top: cross.y }} />
      <div
        className="cross-label mono"
        aria-hidden="true"
        style={{ left: Math.min(cross.x + 12, cross.w - 150), top: cross.y + 12 }}
      >
        X {pad(cross.x)} · Y {pad(cross.y)}
      </div>
    </>
  );
};

// "Request for information": a one-question form answered by Gemini.
const useRfi = () => {
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const history = useRef([]);
  // A ref, not the `loading` state, so two clicks in the same frame cannot both start a request.
  const inFlight = useRef(false);
  const context = useMemo(() => buildPortfolioContext(), []);

  const ask = useCallback(
    async (rawQuestion) => {
      const question = rawQuestion.trim();
      if (!question || inFlight.current) return;
      inFlight.current = true;
      const number = String(history.current.filter((m) => m.role === "user").length + 1).padStart(3, "0");
      setLoading(true);
      setAnswer({ number, question, text: "", error: false });

      const keyError = getMissingApiKeyError(import.meta.env.VITE_GEMINI_API_KEY);
      if (keyError) {
        setAnswer({
          number,
          question,
          text: `The AI desk is offline right now. Email ${CONTACT.email} and I'll answer it myself.`,
          error: true,
        });
        setLoading(false);
        inFlight.current = false;
        return;
      }

      try {
        const text = await fetchAskAiResponse(
          import.meta.env.VITE_GEMINI_API_KEY,
          question,
          history.current,
          context,
        );
        history.current = [
          ...history.current,
          { role: "user", text: question },
          { role: "assistant", text },
        ];
        setAnswer({ number, question, text, error: false });
      } catch (error) {
        setAnswer({
          number,
          question,
          text: `${error.message.replace(/[.!?]?$/, ".")} You can also email ${CONTACT.email}.`,
          error: true,
        });
      } finally {
        setLoading(false);
        inFlight.current = false;
      }
    },
    [context],
  );

  return { answer, loading, ask };
};

const RfiForm = ({ typing }) => {
  const [question, setQuestion] = useState("");
  const [focused, setFocused] = useState(false);
  const { answer, loading, ask } = useRfi();
  // Stops while the field has focus, so a screen reader reads the full placeholder, not a fragment.
  const placeholder = useTypewriter(RFI_PHRASES, {
    enabled: typing && question === "" && !focused,
    fallback: RFI_FALLBACK_PLACEHOLDER,
  });

  const submit = (event) => {
    event.preventDefault();
    ask(question);
  };

  // Buttons stay enabled (aria-disabled) so focus is not lost; useRfi ignores repeats while a request runs.
  const askTypical = (text) => {
    if (loading) return;
    setQuestion(text);
    ask(text);
  };

  return (
    <div className="rfi-wrap">
      <form className="rfi" onSubmit={submit}>
        <div className="rfi-head mono">
          <label htmlFor="rfi">RFI — REQUEST FOR INFORMATION</label>
          <span>NO. 001 · ANSWERED BY AI</span>
        </div>
        <div className="rfi-row">
          <input
            id="rfi"
            type="text"
            autoComplete="off"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
          />
          <button type="submit" className="mono rfi-submit" aria-disabled={loading}>
            {loading ? "PLOTTING…" : "SUBMIT →"}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {answer && (
          <div className={`rfi-answer ${answer.error ? "is-error" : ""}`}>
            <div className="mono rfi-answer-head">
              <span>RESPONSE · RFI {answer.number}</span>
              <span>{loading ? "IN PROGRESS" : answer.error ? "NOT ANSWERED" : "ANSWERED"}</span>
            </div>
            <p className="mono rfi-answer-q">Q — {answer.question}</p>
            <p className="rfi-answer-text">{loading ? "Drafting a response…" : answer.text}</p>
          </div>
        )}
      </div>

      <div className="typical mono">
        <span>TYPICAL RFIs:</span>
        {TYPICAL_RFIS.map((text) => (
          <button
            key={text}
            type="button"
            onClick={() => askTypical(text)}
            aria-disabled={loading}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
};

const Cover = ({ typing }) => (
  <section id="cover" className="sheet cover">
    <div className="cover-meta mono">
      <span>SHEET A-000 · COVER</span>
      <span>CHANDIGARH, IN · 30.73°N 76.78°E · IST</span>
    </div>
    <div className="dimension mono anim-dim" aria-hidden="true">
      <span className="tick" />
      <span className="rule" />
      <span className="dim-label">SOFTWARE DEVELOPER — REACT NATIVE · FULL STACK</span>
      <span className="rule" />
      <span className="tick" />
    </div>
    <p className="visually-hidden">Software developer — React Native and full stack.</p>
    <h1 className="display name">
      <span className="outline anim-plot">Ankit</span>
      <span className="anim-plot2">Chaudhary</span>
    </h1>
    <div className="redline cover-redline">
      <RevTriangle className="anim-tri" />
      <span className="hand anim-write">rev 2 — five new builds since v1, see A-100 ↓</span>
    </div>

    <div className="cover-grid">
      <div className="cover-main">
        <p className="lede">
          I build high-performance apps that feel smooth on the surface and stay reliable under
          real-world load — mobile, web and cloud, from first sketch to release.
        </p>
        <RfiForm typing={typing} />
      </div>

      <div className="cover-side">
        <div className="portrait">
          <img src={profilePhoto} alt="Portrait of Ankit Chaudhary" width="300" height="300" />
          {["1", "2", "3"].map((n) => (
            <span key={n} className={`keynote-tag mono tag-${n}`} aria-hidden="true">
              {n}
            </span>
          ))}
        </div>
        <div className="notes mono">
          <span className="notes-head">KEYNOTES</span>
          {KEYNOTES.map((note, index) => (
            <span key={note}>
              {index + 1} — {note}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="cover-foot">
      <nav className="sheet-index mono" aria-label="Sheet index">
        <span className="box-head">SHEET INDEX</span>
        <div className="sheet-index-links">
          <a href="#work">A-100 · Selected work</a>
          <a href="#revisions">A-110 · Revision history</a>
          <a href="#open-source">A-200 · Open source</a>
          <a href="#stack">A-300 · Materials schedule</a>
          <a href="#record">A-400 · Record &amp; specs</a>
          <a href="#resume">A-410 · Résumé</a>
          <a href="#contact">A-500 · Contact</a>
        </div>
      </nav>
      <div className="title-block mono">
        <div className="tb-project">
          <span className="tb-label">PROJECT</span>
          <span className="display">Personal portfolio</span>
        </div>
        <div className="tb-half tb-right-rule">
          <span className="tb-label">DRAWN BY</span>A. CHAUDHARY
        </div>
        <div className="tb-half">
          <span className="tb-label">CHECKED BY</span>
          <span className="hand red anim-write2">you, hopefully</span>
        </div>
        <div className="tb-third tb-right-rule">
          <span className="tb-label">SCALE</span>1 : 1
        </div>
        <div className="tb-third tb-right-rule">
          <span className="tb-label">REV</span>
          {ISSUE.rev}
        </div>
        <div className="tb-third tb-sheet">
          <span className="tb-label">SHEET</span>A-000
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="sheet contact">
    <div className="contact-main">
      <span className="mono caption">SHEET A-500 · CONTACT</span>
      <h2 className="display contact-title">
        Let’s draw up <span className="outline">rev 3</span> together.
      </h2>
      <div className="contact-links mono">
        <a href={`mailto:${CONTACT.email}`} className="btn btn-filled">
          {CONTACT.email}
        </a>
        <External href={CONTACT.github} className="btn">
          GITHUB ↗
        </External>
        <External href={CONTACT.linkedin} className="btn">
          LINKEDIN ↗
        </External>
        <a href={RESUME.pdf} download={RESUME.fileName} className="btn">
          RÉSUMÉ ↓
        </a>
      </div>
    </div>
    <div className="contact-stamp">
      <div className="stamp mono anim-stamp">
        <span className="display">Issued for review</span>
        <span className="stamp-date">A. CHAUDHARY · {ISSUE.issued}</span>
      </div>
    </div>
  </section>
);

const DrawingSet = () => {
  const reducedMotion = usePrefersReducedMotion();
  const { lens, sticky, toggleSticky } = useXray();
  const clock = useIstClock();
  const { cross, onPointerMove, onPointerLeave } = useCrosshair(!reducedMotion);

  return (
    <div className={`ds-root ${lens ? "xray-on" : ""}`}>
      <a className="skip-link mono" href="#main">
        Skip to content
      </a>
      {lens && (
        // Separate siblings, not one wrapper: each layer must blend with the page itself.
        <>
          {["invert", "hue", "lift", "ring"].map((layer) => (
            <div
              key={layer}
              className={`xray xray-${layer}`}
              aria-hidden="true"
              style={{ left: lens.x, top: lens.y }}
            >
              {layer === "ring" && <span className="xray-label mono">X-RAY · BLUEPRINT</span>}
            </div>
          ))}
        </>
      )}
      <div className="paper" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <Crosshair cross={cross} />
        <ZoneStrip position="top" />

        <header className="ds-header mono">
          <a href="#cover" className="brand">
            <span className="display monogram">AC</span>
            PORTFOLIO — DRAWING SET
          </a>
          <nav className="ds-nav" aria-label="Sheets">
            <a href="#work">A-100 WORK</a>
            <a href="#open-source">A-200 OPEN SOURCE</a>
            <a href="#stack">A-300 STACK</a>
            <a href="#record">A-400 RECORD</a>
            <a href="#resume">A-410 RÉSUMÉ</a>
            <a href="#contact">A-500 CONTACT</a>
          </nav>
          <button
            type="button"
            className="mode-toggle mono"
            onClick={toggleSticky}
            aria-pressed={sticky}
            title="Or hold Shift. On a phone, long-press."
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="M16 16l5 5M11 7v8M7 11h8" />
            </svg>
            X-RAY
            <span className="key-hint" aria-hidden="true">HOLD ⇧</span>
          </button>
          <span className="issue">
            <b>{clock} IST</b> · REV {ISSUE.rev} · ISSUED {ISSUE.issued}
          </span>
        </header>

        <main id="main" tabIndex={-1}>
          <Cover typing={!reducedMotion} />
          <WorkSheet />
          <OpenSourceSheet />
          <StackSheet />
          <RecordSheet />
          <ResumeSheet />
          <Contact />
        </main>

        <footer className="ds-footer mono">
          <span>© 2026 ANKIT CHAUDHARY · CHAUDHARYANKIT.IN</span>
          <span>DO NOT SCALE FROM DRAWING</span>
        </footer>
        <ZoneStrip position="bottom" />
      </div>
    </div>
  );
};

export default DrawingSet;
