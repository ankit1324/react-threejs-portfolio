import { useMemo } from "react";
import { GENERAL_NOTES, buildRecord } from "../../constants/drawingSet";
import { External, SectionTitle } from "./shared";
import "./record.css";

// Today as a fractional year, the same unit buildRecord uses for start/end.
const fractionalNow = () => {
  const today = new Date();
  return today.getFullYear() + (today.getMonth() + (today.getDate() - 1) / 31) / 12;
};

const pct = (value) => value.toFixed(2);

// Lays the jobs and the degree out on a year axis: from the first start year to the end of this year.
const buildSchedule = (rows, now) => {
  const spans = rows
    .filter((row) => (row.kind === "job" || row.kind === "degree") && row.start != null)
    .sort((a, b) => a.start - b.start);
  if (!spans.length) return null;

  const from = Math.floor(spans[0].start);
  const to = Math.max(Math.floor(now) + 1, ...spans.map((row) => Math.ceil(row.end ?? now)));
  const span = to - from;
  const at = (value) => ((Math.min(Math.max(value, from), to) - from) / span) * 100;

  return {
    span,
    now: at(now),
    years: Array.from({ length: span + 1 }, (_, index) => from + index),
    items: spans.map((row) => {
      const present = row.end == null;
      const start = at(row.start);
      return {
        ...row,
        present,
        start,
        end: at(present ? now : row.end),
        fromYear: Math.floor(row.start),
        toYear: present ? "NOW" : Math.floor(row.end - 0.001),
      };
    }),
  };
};

const Schedule = ({ schedule }) => (
  <div className="tl" style={{ "--years": schedule.span, "--now": pct(schedule.now) }}>
    <ol className="tl-lanes">
      {schedule.items.map((item) => (
        <li
          key={item.code}
          className={`tl-item tl-${item.kind}${item.present ? " is-present" : ""}${item.start > 50 ? " flip" : ""}`}
          style={{ "--s": pct(item.start), "--e": pct(item.end) }}
        >
          <span className="tl-years mono" aria-hidden="true">
            <span>{item.fromYear}</span>
            <span className={item.present ? "red" : undefined}>{item.toYear}</span>
          </span>
          <span className="tl-label">
            <b className="tl-role display">{item.role}</b>
            <span className="tl-org mono caption">
              {item.org}
              {item.present && <span className="red"> · PRESENT</span>}
            </span>
            <span className="visually-hidden">, {item.date}</span>
          </span>
          <span className="tl-bar" aria-hidden="true" />
        </li>
      ))}
    </ol>
    <span className="tl-now" aria-hidden="true" />
    <div className="tl-axis mono" aria-hidden="true">
      {schedule.years.map((year, index) => (
        <span key={year} className="tl-year" style={{ "--x": pct((index / schedule.span) * 100) }}>
          {year}
        </span>
      ))}
    </div>
  </div>
);

const RecordSheet = () => {
  const rows = useMemo(() => buildRecord(), []);
  const schedule = useMemo(() => buildSchedule(rows, fractionalNow()), [rows]);
  const certs = rows.filter((row) => row.kind === "cert");
  const first = schedule?.years[0];

  return (
    <section id="record" className="sheet">
      <SectionTitle
        number="4"
        sheet="A-400"
        title="Record & specs"
        caption="EXPERIENCE · EDUCATION · CERTIFICATES"
      />

      {schedule && (
        <div className="record-block">
          <h3 className="record-head mono caption">SCHEDULE · {first} → NOW</h3>
          <Schedule schedule={schedule} />
        </div>
      )}

      <div className="record-foot">
        <div className="record-block">
          <h3 className="record-head mono caption">APPROVALS</h3>
          <ul className="approvals">
            {certs.map((cert) => (
              <li key={cert.code}>
                <External href={cert.href} className="approval mono">
                  <span className="approval-issuer display">{cert.issuer}</span>
                  <span className="approval-subject">{cert.subject}</span>
                  {cert.year && <span className="approval-year">{cert.year}</span>}
                  <span className="visually-hidden">: {cert.title}, credential (opens in a new tab)</span>
                </External>
              </li>
            ))}
          </ul>
        </div>
        {GENERAL_NOTES[0] && (
          <p className="redline record-note">
            <span className="hand">{GENERAL_NOTES[0]}</span>
          </p>
        )}
      </div>
    </section>
  );
};

export default RecordSheet;
