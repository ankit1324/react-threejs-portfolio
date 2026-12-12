import { RESUME } from "../../constants/resume";
import { SectionTitle } from "./shared";
import "./resume.css";

// Placeholder: a download link for the current résumé; the full A-410 sheet replaces it.
const ResumeSheet = () => (
  <section id="resume" className="sheet">
    <SectionTitle number="4.1" sheet="A-410" title="Résumé" caption={`ONE PAGE · PDF · ${RESUME.updated}`} />
    <a href={RESUME.pdf} download={RESUME.fileName} className="btn mono">
      DOWNLOAD PDF ↓
    </a>
  </section>
);

export default ResumeSheet;
