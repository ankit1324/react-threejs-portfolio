import { MATERIALS } from "../../constants/drawingSet";
import { SectionTitle } from "./shared";
import "./stack.css";

const StackSheet = () => (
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

export default StackSheet;
