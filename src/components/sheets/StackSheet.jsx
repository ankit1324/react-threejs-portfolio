import { MATERIALS } from "../../constants/drawingSet";
import { SectionTitle } from "./shared";
import "./stack.css";

const MATERIAL_BY_CODE = Object.fromEntries(
  MATERIALS.map((material) => [material.code, material]),
);

const MATERIAL_GROUPS = [
  {
    number: "01",
    title: "Product surfaces",
    codes: ["M-01", "M-02", "M-03", "M-04", "M-05", "M-09"],
  },
  {
    number: "02",
    title: "Delivery systems",
    codes: ["M-06", "M-07", "M-08", "M-10"],
  },
];

const MaterialGroup = ({ group }) => {
  const materials = group.codes.map((code) => MATERIAL_BY_CODE[code]);

  return (
    <section className="materials-group" aria-labelledby={`materials-group-${group.number}`}>
      <div className="materials-group-head">
        <span className="materials-group-number mono">{group.number}</span>
        <h3 id={`materials-group-${group.number}`} className="materials-group-title display">
          {group.title}
        </h3>
        <span className="materials-group-count mono">{String(materials.length).padStart(2, "0")} MATERIALS</span>
      </div>
      <div className="material-grid">
        {materials.map((material) => {
          const materialId = `material-${material.code.toLowerCase()}`;
          const projects = material.usedIn.split(", ");

          return (
            <article
              key={material.code}
              className={`material-tile material-${material.code.toLowerCase()}`}
              aria-labelledby={materialId}
            >
              <div className="material-swatch" aria-hidden="true" />
              <div className="material-info">
                <div className="material-meta mono">
                  <span className="material-code">{material.code}</span>
                  <span className="material-type">{material.type}</span>
                </div>
                <h4 id={materialId} className="material-name display">{material.name}</h4>
                <div className="material-projects" aria-label={`Used in ${material.usedIn}`}>
                  {projects.map((project) => (
                    <span key={project} className="project-tag mono">{project}</span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

const StackSheet = () => (
  <section id="stack" className="sheet">
    <SectionTitle
      number="2"
      sheet="A-200"
      title="Materials schedule"
      caption="MATERIAL LEGEND · 10 SPECIMENS · NTS"
    />
    <div className="materials-board card" aria-labelledby="materials-key-title">
      <div className="materials-legend-head">
        <div className="materials-legend-title-wrap">
          <span className="mono caption">A-200 / MATERIAL KEY</span>
          <h3 id="materials-key-title" className="materials-legend-title display">Stack legend</h3>
        </div>
        <div className="materials-legend-meta">
          <span className="mono caption">REV 2 · 10 SAMPLES</span>
          <span className="hand red materials-redline" aria-hidden="true">most used → React</span>
        </div>
      </div>
      <div className="materials-dimension dimension small mono" aria-hidden="true">
        <span className="tick" />
        <span className="rule" />
        <span className="dim-label">TYPE / MATERIAL / PROJECT</span>
        <span className="rule" />
        <span className="tick" />
      </div>
      <div className="materials-groups">
        {MATERIAL_GROUPS.map((group) => (
          <MaterialGroup key={group.number} group={group} />
        ))}
      </div>
    </div>
  </section>
);

export default StackSheet;
