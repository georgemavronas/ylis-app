import { Link } from "react-router-dom";
import ScrollArrow from "./ScrollArrow";
import "../styles/Hero.css";

const highlights = [
  {
    title: "Πώληση & Διαχείριση Ακινήτων",
    text: "Υποστήριξη σε κάθε βήμα της συναλλαγής σας.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11.5 12 4l8 7.5" />
        <path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" />
      </svg>
    ),
  },
  {
    title: "Ποιότητα, Ασφάλεια & Συμμόρφωση",
    text: "Κάθε έργο πληροί τα ισχύοντα πρότυπα.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Από τη μελέτη έως την παράδοση",
    text: "Αναλαμβάνουμε ολόκληρο τον κύκλο του έργου.",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
        <path d="M9 12.5l2 2 4-4" />
      </svg>
    ),
  },
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-main">
        <div className="hero-content">
          <p className="hero-eyebrow">Ακίνητα &amp; Κατασκευές</p>

          <h1 className="hero-title">
            Χτίζουμε ακίνητα
            <br />
            με όραμα και αξιοπιστία
          </h1>

          <p className="hero-subtitle">
            Από την πώληση και τη μελέτη έως την κατασκευή και την παράδοση,
            αναλαμβάνουμε ολόκληρο το έργο σας με τεχνογνωσία και συνέπεια.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="hero-btn-primary">
              Οι υπηρεσίες μας
            </Link>
            <Link to="/contact" className="hero-btn-secondary">
              Επικοινωνία
            </Link>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="/building.svg"
            alt="Σύγχρονο κτίριο της YLIS"
            className="hero-image"
          />
        </div>

        <ScrollArrow to="#services" label="Μετάβαση στις υπηρεσίες" />
      </div>

      <div className="hero-highlights">
        {highlights.map((item) => (
          <div className="hero-highlight" key={item.title}>
            <span className="hero-highlight-icon">{item.icon}</span>
            <div>
              <h3 className="hero-highlight-title">{item.title}</h3>
              <p className="hero-highlight-text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
