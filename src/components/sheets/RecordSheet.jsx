import { useMemo } from "react";
import { GENERAL_NOTES, buildRecord } from "../../constants/drawingSet";
import { External, SectionTitle } from "./shared";
import "./record.css";

const RecordSheet = () => {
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

export default RecordSheet;
