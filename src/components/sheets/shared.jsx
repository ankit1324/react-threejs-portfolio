import { ISSUE } from "../../constants/drawingSet";

export const RevTriangle = ({ size = 28, className = "" }) => (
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

export const SectionTitle = ({ number, sheet, title, caption }) => (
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

export const External = ({ href, className, children }) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">
    {children}
  </a>
);

