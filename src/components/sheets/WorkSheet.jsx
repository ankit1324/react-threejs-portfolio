import { useEffect, useRef, useState } from "react";
import architShot from "../../assets/work/archit.webp";
import claudeDelegateShot from "../../assets/work/claude-delegate.webp";
import cuewellShot from "../../assets/work/cuewell.webp";
import echoframeShot from "../../assets/work/echoframe.webp";
import gameToBrowserShot from "../../assets/work/game-to-browser.webp";
import { DETAILS, FEATURED, ISSUE, REVISIONS } from "../../constants/drawingSet";
import { External, RevTriangle, SectionTitle } from "./shared";
import "./work.css";

const CLOUD_INSET = 18;

const DETAIL_MEDIA = {
  cuewell: {
    src: cuewellShot,
    width: 1440,
    height: 900,
    caption: "FIG. 2 · DESKTOP",
    objectPosition: "center top",
    alt: "Cuewell desktop landing page showing interview copilot headline, macOS download button, and app icon",
  },
  echoframe: {
    src: echoframeShot,
    width: 1440,
    height: 900,
    caption: "FIG. 3 · ANDROID",
    objectPosition: "0% 14%",
    alt: "GitHub repository page for EchoFrame showing Android app files and description",
  },
  schematic: {
    src: claudeDelegateShot,
    width: 1440,
    height: 900,
    caption: "FIG. 4 · DEV TOOLING",
    objectPosition: "0% 14%",
    alt: "GitHub repository page for claude-delegate showing skill modules and README",
  },
  wasm: {
    src: gameToBrowserShot,
    width: 1440,
    height: 701,
    caption: "FIG. 5 · WEBASSEMBLY",
    objectPosition: "center",
    alt: "Endless Sky space trading game running inside a browser tab via WebAssembly",
  },
};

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

const PinnedPhoto = ({
  src,
  alt,
  width,
  height,
  caption,
  objectPosition = "center",
  lazy = true,
  className = "",
}) => (
  <figure className={`pinned-photo ${className}`}>
    <div className="pinned-mat">
      <div className="pinned-viewport">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={lazy ? "lazy" : undefined}
          decoding="async"
          className="pinned-img"
          style={{ objectPosition }}
        />
      </div>
    </div>
    <figcaption className="pinned-caption mono">
      <span>{caption}</span>
    </figcaption>
  </figure>
);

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
          <PinnedPhoto
            src={architShot}
            width={1440}
            height={810}
            lazy={false}
            caption="FIG. 1 · WEB APP"
            alt="ArchIt web app showing a 3D house model on a grid plot with exterior material swatches"
            className="featured-shot"
          />
        </div>
        <div className="featured-text">
          <h3 className="display featured-name">{FEATURED.name}</h3>
          <p className="featured-summary">{FEATURED.summary}</p>
          <ul className="spec-tags mono" aria-label="Core stack">
            {FEATURED.notes.slice(0, 3).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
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
  const media = DETAIL_MEDIA[detail.drawing];
  const sheetRef = detail.sheet.split(" · ")[0];

  return (
    <article className="detail card">
      <div className="detail-head mono">
        <span>{sheetRef}</span>
        <RevTriangle size={22} className="anim-scroll-tri" />
      </div>
      {media && (
        <PinnedPhoto
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          caption={media.caption}
          objectPosition={media.objectPosition}
          className="detail-shot"
        />
      )}
      <div className="detail-body">
        <h3 className="display detail-name">{detail.name}</h3>
        <p className="detail-summary">{detail.summary}</p>
        <External href={detail.link.href} className="mono text-link">
          {detail.link.label}
          <span className="visually-hidden"> — {detail.name} (opens in a new tab)</span>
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
      <div className="revisions-head mono">
        <h3 className="table-title">A-110 · REVISION HISTORY</h3>
        <span className="caption">REV / DATE / PROJECT</span>
      </div>
      <div className="rev-board card">
        <ol className="rev-grid mono" aria-label="A-110 revision history">
          {REVISIONS.map((row) => {
            const isCurrent = row.rev === ISSUE.rev;
            return (
              <li key={row.name} className="rev-cell">
                <div className="rev-meta">
                  <span className={isCurrent ? "rev-current" : "muted"}>
                    {isCurrent ? `△${row.rev}` : row.rev}
                  </span>
                  <span className="muted">{row.date}</span>
                </div>
                <External href={row.href} className="rev-link">
                  {row.name} ↗
                </External>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

export default WorkSheet;
