import { RESUME } from "../../constants/resume";
import { External, SectionTitle } from "./shared";
import "./resume.css";

// "10K+" → ["10", "K+"]: the figure is set large, its unit smaller.
const splitFigure = (value) => {
  const match = /^([\d.,]+)(.*)$/.exec(value);
  return match ? [match[1], match[2]] : [value, ""];
};

const pageCount = `${RESUME.pages} PAGE${RESUME.pages === 1 ? "" : "S"}`;
const fileType = (RESUME.fileName.split(".").pop() || "pdf").toUpperCase();
// "OCT 2026" → "Oct 2026" for the handwritten note.
const issued = RESUME.updated.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
// The figures are sized so the longest one fits its cell.
const figureChars = Math.max(1, ...RESUME.highlights.map((item) => item.value.length));

const PinnedPage = () => (
  <div className="rs-plate">
    <div className="rs-frame">
      <a
        className="rs-page"
        href={RESUME.pdf}
        target="_blank"
        rel="noreferrer"
        aria-label="Open résumé PDF (opens in a new tab)"
        tabIndex={-1}
      >
        <img
          className="rs-img"
          src={RESUME.preview}
          width={RESUME.previewWidth}
          height={RESUME.previewHeight}
          loading="lazy"
          decoding="async"
          alt="Ankit Chaudhary’s one-page résumé"
        />
        <span className="rs-stamp mono anim-stamp" aria-hidden="true">
          <span className="rs-stamp-for">ISSUED FOR</span>
          <span className="rs-stamp-word display">Hiring</span>
          <span className="rs-stamp-date">{RESUME.updated}</span>
        </span>
      </a>
    </div>
    <div className="rs-dim mono" aria-hidden="true">
      <span className="rs-dim-tick" />
      <span className="rs-dim-rule" />
      <span className="rs-dim-label">A4 · {pageCount}</span>
      <span className="rs-dim-rule" />
      <span className="rs-dim-tick" />
    </div>
  </div>
);

const TitleBlock = () => (
  <div className="rs-block">
    <div className="rs-block-head">
      <h3 className="rs-block-title mono">HIGHLIGHTS</h3>
      <span className="rs-block-sheet mono" aria-hidden="true">
        A-410
      </span>
    </div>
    <ul className="rs-figures" style={{ "--rs-chars": figureChars }}>
      {RESUME.highlights.map(({ value, label }) => {
        const [figure, unit] = splitFigure(value);
        return (
          <li key={label} className="rs-figure">
            <span className="rs-value display">
              {figure}
              {unit && <span className="rs-unit">{unit}</span>}
            </span>
            <span className="rs-label mono">{label}</span>
          </li>
        );
      })}
    </ul>
    <div className="rs-actions mono">
      <a className="btn btn-filled" href={RESUME.pdf} download={RESUME.fileName}>
        DOWNLOAD PDF <span aria-hidden="true">↓</span>
      </a>
      <External href={RESUME.pdf} className="btn">
        OPEN<span className="visually-hidden"> résumé PDF in a new tab</span>{" "}
        <span aria-hidden="true">↗</span>
      </External>
    </div>
    <p className="rs-meta mono">
      {fileType} · {pageCount} · {RESUME.size} · REV {RESUME.updated}
    </p>
  </div>
);

const ResumeSheet = () => (
  <section id="resume" className="sheet">
    <SectionTitle
      number="4.1"
      sheet="A-410"
      title="Résumé"
      caption="CURRENT ISSUE · SUPERSEDES ALL PREVIOUS"
    />
    <div className="rs-board">
      <PinnedPage />
      <div className="rs-side">
        <p className="redline rs-redline anim-scroll-write" aria-hidden="true">
          <svg className="rs-arrow" viewBox="0 0 56 26" width="56" height="26">
            <path d="M54 5 C 40 22, 20 24, 4 14 M13 8 L4 14 L14 19" />
          </svg>
          <span className="hand">latest — {issued}</span>
        </p>
        <TitleBlock />
      </div>
    </div>
  </section>
);

export default ResumeSheet;
