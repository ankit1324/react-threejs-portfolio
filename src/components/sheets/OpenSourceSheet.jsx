import { UPSTREAM_PRS, UPSTREAM_REPOS } from "../../constants/openSource";
import { External, SectionTitle } from "./shared";
import "./opensource.css";

// Placeholder list of upstream pull requests; the full A-200 sheet replaces it.
const OpenSourceSheet = () => (
  <section id="open-source" className="sheet">
    <SectionTitle number="2" sheet="A-200" title="Open source" caption="UPSTREAM PULL REQUESTS" />
    <ul className="mono">
      {UPSTREAM_PRS.map((pr) => (
        <li key={pr.url}>
          <External href={pr.url}>
            {UPSTREAM_REPOS[pr.repo].name} #{pr.number}
          </External>{" "}
          {pr.title}
        </li>
      ))}
    </ul>
  </section>
);

export default OpenSourceSheet;
