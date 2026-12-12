import { useEffect, useRef, useState } from "react";
import { DETAILS, FEATURED, ISSUE, REVISIONS } from "../../constants/drawingSet";
import { ArchItDrawing, DETAIL_DRAWINGS } from "../Drawings";
import { External, RevTriangle, SectionTitle } from "./shared";
import "./work.css";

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

const WorkSheet = () => (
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

export default WorkSheet;
