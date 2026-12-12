import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import profilePhoto from "../assets/pfp.png";
import { resume as resumePdf } from "../assets";
import {
  CONTACT,
  DETAILS,
  FEATURED,
  GENERAL_NOTES,
  ISSUE,
  KEYNOTES,
  MATERIALS,
  REVISIONS,
  RFI_FALLBACK_PLACEHOLDER,
  RFI_PHRASES,
  TYPICAL_RFIS,
  buildPortfolioContext,
  buildRecord,
} from "../constants/drawingSet";
import { fetchAskAiResponse, getMissingApiKeyError } from "./askAi";
import { ArchItDrawing, DETAIL_DRAWINGS } from "./Drawings";
import {
  useBlueprintMode,
  useCrosshair,
  useIstClock,
  usePrefersReducedMotion,
  useTypewriter,
} from "./drawingHooks";
import "./drawingSet.css";

const ZONES = ["1", "2", "3", "4", "5", "6", "7", "8"];

const ZoneStrip = ({ position }) => (
  <div className={`zones mono zones-${position}`} aria-hidden="true">
    {ZONES.map((zone) => (
      <span key={zone}>{zone}</span>
    ))}
  </div>
);

const RevTriangle = ({ size = 28, className = "" }) => (
  <svg
    aria-hidden="true"
    className={`rev-tri ${className}`}
    width={size}
    height={(size * 25) / 28}
    viewBox="0 0 28 25"
  >
    <path d="M14 2 L26 23 H2 Z" />
    <text x="14" y="20" textAnchor="middle">
      {ISSUE.rev}
    </text>
  </svg>
);

const SectionTitle = ({ number, sheet, title, caption }) => (
  <div className="section-title">
    <div className="bubble mono" aria-hidden="true">
      <span>{number}</span>
      <span>{sheet}</span>
    </div>
    <div className="section-heading">
      <h2 className="display">{title}</h2>
      <span className="mono caption">{caption}</span>
    </div>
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

const External = ({ href, className, children }) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">
    {children}
  </a>
);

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
          text: `${error.message} You can also email ${CONTACT.email}.`,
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
          <a href="#stack">A-200 · Materials schedule</a>
          <a href="#record">A-300 · Record &amp; specs</a>
          <a href="#contact">A-400 · Contact</a>
          <a href={resumePdf} target="_blank" rel="noreferrer">
            X-001 · Résumé (PDF) ↓
          </a>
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

const CLOUD_INSET = 18;

// Scalloped "revision cloud" path around a w×h box, inset so the bumps fall in the padding.
export const cloudPath = (w, h, inset = CLOUD_INSET, bump = Math.max(12, Math.min(22, w / 28))) => {
  const x0 = inset;
  const y0 = inset;
  const width = Math.max(w - inset * 2, bump);
  const height = Math.max(h - inset * 2, bump);
  const across = Math.max(1, Math.round(width / (bump * 2)));
  const down = Math.max(1, Math.round(height / (bump * 2)));
  const sx = width / across;
  const sy = height / down;
  const rise = bump * 0.8;
  const side = (count, arc) => Array.from({ length: count }, () => arc).join(" ");
  return [
    `M${x0} ${y0}`,
    side(across, `a${sx / 2} ${rise} 0 0 1 ${sx} 0`),
    side(down, `a${rise} ${sy / 2} 0 0 1 0 ${sy}`),
    side(across, `a${sx / 2} ${rise} 0 0 1 ${-sx} 0`),
    side(down, `a${rise} ${sy / 2} 0 0 1 0 ${-sy}`),
    "Z",
  ].join(" ");
};

const useElementSize = () => {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof ResizeObserver === "undefined") return undefined;
    // offsetWidth/Height include the padding the cloud is drawn in; contentRect would not.
    const observer = new ResizeObserver(() => {
      setSize({ w: node.offsetWidth, h: node.offsetHeight });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, size];
};

const Featured = () => {
  const [ref, size] = useElementSize();
  return (
    <div className="featured" ref={ref}>
      {size && (
        <svg
          className="cloud-svg"
          aria-hidden="true"
          viewBox={`0 0 ${size.w} ${size.h}`}
          width={size.w}
          height={size.h}
        >
          <path className="cloud" pathLength="1" d={cloudPath(size.w, size.h)} />
        </svg>
      )}
      <article className="featured-card card">
        <div className="featured-visual">
          <div className="dimension small mono" aria-hidden="true">
            <span className="tick" />
            <span className="rule" />
            <span className="dim-label">{FEATURED.dimension}</span>
            <span className="rule" />
            <span className="tick" />
          </div>
          <div className="drawing-frame wide">
            <ArchItDrawing />
          </div>
        </div>
        <div className="featured-text">
          <span className="mono caption">{FEATURED.sheet}</span>
          <h3 className="display featured-name">{FEATURED.name}</h3>
          <p className="featured-summary">{FEATURED.summary}</p>
          <div className="notes mono">
            <span className="notes-head">GENERAL NOTES</span>
            {FEATURED.notes.map((note, index) => (
              <span key={note}>
                {index + 1}. {note}
              </span>
            ))}
          </div>
          <External href={FEATURED.link.href} className="mono btn btn-filled">
            {FEATURED.link.label}
          </External>
        </div>
      </article>
      <span className="hand red featured-redline anim-scroll-write" aria-hidden="true">
        {FEATURED.redline}
      </span>
    </div>
  );
};

const Detail = ({ detail }) => {
  const Drawing = DETAIL_DRAWINGS[detail.drawing];
  return (
    <article className="detail card">
      <div className="detail-head mono">
        <span>{detail.sheet}</span>
        <RevTriangle size={24} className="anim-scroll-tri" />
      </div>
      <div className={`drawing-frame ${detail.drawing === "schematic" ? "schematic" : ""}`}>
        {Drawing && <Drawing />}
      </div>
      <div className="detail-body">
        <h3 className="display detail-name">{detail.name}</h3>
        <p>{detail.summary}</p>
        <External href={detail.link.href} className="mono text-link">
          {detail.link.label}
        </External>
      </div>
    </article>
  );
};

const Work = () => (
  <section id="work" className="sheet">
    <SectionTitle
      number="1"
      sheet="A-100"
      title="Selected work"
      caption="SCALE: NOT TO SCALE · 5 NEW IN REV 2"
    />
    <Featured />
    <div className="details">
      {DETAILS.map((detail) => (
        <Detail key={detail.name} detail={detail} />
      ))}
    </div>

    <div id="revisions" className="revisions">
      <h3 className="mono table-title">A-110 · REVISION HISTORY</h3>
      <div className="table-wrap card" tabIndex={0} role="region" aria-label="A-110 revision history">
        <table className="t">
          <thead>
            <tr>
              <th scope="col" style={{ width: "8%" }}>REV</th>
              <th scope="col" style={{ width: "12%" }}>DATE</th>
              <th scope="col" style={{ width: "26%" }}>PROJECT</th>
              <th scope="col" style={{ width: "46%" }}>DESCRIPTION</th>
              <th scope="col" style={{ width: "8%" }}>BY</th>
            </tr>
          </thead>
          <tbody>
            {REVISIONS.map((row) => (
              <tr key={row.name}>
                <td className={row.rev === ISSUE.rev ? "rev-current" : ""}>
                  {row.rev === ISSUE.rev ? `△${row.rev}` : row.rev}
                </td>
                <td>{row.date}</td>
                <th scope="row">
                  <External href={row.href}>{row.name} ↗</External>
                </th>
                <td>{row.note}</td>
                <td>AC</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

const Stack = () => (
  <section id="stack" className="sheet">
    <SectionTitle
      number="2"
      sheet="A-200"
      title="Materials schedule"
      caption="EVERY MATERIAL TRACED TO WHERE IT WAS USED"
    />
    <div className="table-wrap card" tabIndex={0} role="region" aria-label="A-200 materials schedule">
      <table className="t">
        <thead>
          <tr>
            <th scope="col" style={{ width: "10%" }}>CODE</th>
            <th scope="col" style={{ width: "34%" }}>MATERIAL</th>
            <th scope="col" style={{ width: "20%" }}>TYPE</th>
            <th scope="col" style={{ width: "36%" }}>USED IN</th>
          </tr>
        </thead>
        <tbody>
          {MATERIALS.map((row) => (
            <tr key={row.code}>
              <td>{row.code}</td>
              <th scope="row">{row.name}</th>
              <td>{row.type}</td>
              <td>{row.usedIn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const Record = () => {
  const rows = useMemo(() => buildRecord(), []);
  return (
    <section id="record" className="sheet">
      <SectionTitle
        number="3"
        sheet="A-300"
        title="Record & specs"
        caption="EXPERIENCE · EDUCATION · CERTIFICATES"
      />
      <div className="record-grid">
        <ol className="record mono">
          {rows.map((row) => (
            <li key={row.code}>
              <span className="record-code">{row.code}</span>
              <span className="record-text">
                <b>
                  {row.href ? <External href={row.href}>{row.title} ↗</External> : row.title}
                </b>
                <span className="muted">{row.detail}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="card general-notes">
          <span className="notes-head mono">GENERAL NOTES</span>
          {GENERAL_NOTES.map((note, index) => (
            <p key={note}>
              {index + 1}. {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="sheet contact">
    <div className="contact-main">
      <span className="mono caption">SHEET A-400 · CONTACT</span>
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
        <a href={resumePdf} download="AnkitChaudhary.pdf" className="btn">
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
  const { blueprint, sweeping, toggle } = useBlueprintMode(reducedMotion);
  const clock = useIstClock();
  const { cross, onPointerMove, onPointerLeave } = useCrosshair(!reducedMotion);

  return (
    <div className={`ds-root ${blueprint ? "bp" : ""}`}>
      <a className="skip-link mono" href="#main">
        Skip to content
      </a>
      {sweeping && <div className="sweep" aria-hidden="true" />}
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
            <a href="#stack">A-200 STACK</a>
            <a href="#record">A-300 RECORD</a>
            <a href="#contact">A-400 CONTACT</a>
          </nav>
          <button
            type="button"
            className="mode-toggle mono"
            onClick={toggle}
            aria-label={blueprint ? "Switch to paper mode" : "Switch to blueprint mode"}
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
            </svg>
            {blueprint ? "PAPER MODE" : "BLUEPRINT MODE"}
          </button>
          <span className="issue">
            <b>{clock} IST</b> · REV {ISSUE.rev} · ISSUED {ISSUE.issued}
          </span>
        </header>

        <main id="main" tabIndex={-1}>
          <Cover typing={!reducedMotion} />
          <Work />
          <Stack />
          <Record />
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
