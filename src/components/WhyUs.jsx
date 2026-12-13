import { Link } from "react-router-dom";
import "../styles/WhyUs.css";

const pageReasons = [
  {
    icon: "🛡️",
    title: "logos 1",
    text: "perigrafi",
  },
  {
    icon: "🎯",
    title: "logos 2",
    text: "perigrafi 2",
  },
  {
    icon: "🧱",
    title: "logos 3",
    text: "perigrafi 3",
  },
  {
    icon: "💬",
    title: "logos 4",
    text: "perigrafi 4",
  },
];

const homeReasons = [
  {
    title: "Τεχνογνωσία σε κάθε φάση του έργου",
    text: "Από τη μελέτη και την αδειοδότηση έως την κατασκευή και την παράδοση, καλύπτουμε ολόκληρο τον κύκλο του έργου με ένα έμπειρο τεχνικό επιτελείο.",
  },
  {
    title: "Ποιότητα, ασφάλεια και συμμόρφωση",
    text: "Κάθε κατασκευή ελέγχεται συστηματικά ώστε να πληροί τις ισχύουσες προδιαγραφές ποιότητας, ασφάλειας και τη σχετική νομοθεσία.",
  },
  {
    title: "Συνέπεια σε χρόνο και κόστος",
    text: "Οργανωμένη διοίκηση έργου με σαφές χρονοδιάγραμμα και προϋπολογισμό, ώστε το έργο σας να προχωρά χωρίς εκπλήξεις.",
  },
  {
    title: "Υποστήριξη από την πώληση έως την παράδοση",
    text: "Σας συνοδεύουμε από την αναζήτηση ή την πώληση του ακινήτου έως την ολοκλήρωση της κατασκευής, με ουσιαστική επικοινωνία σε κάθε βήμα.",
  },
];

function WhyUs({ variant = "page" }) {
  const isHome = variant === "home";
  const reasons = isHome ? homeReasons : pageReasons;

  return (
    <section className="whyus" id="about">
      <div className="whyus-header">
        <p className="whyus-eyebrow">Γιατί εμάς</p>
        <h2 className="whyus-title">Χτίζουμε με αξιοπιστία</h2>
      </div>

      <div className="whyus-reasons">
        {reasons.map((reason) => (
          <div
            className={isHome ? "whyus-reason whyus-reason--plain" : "whyus-reason"}
            key={reason.title}
          >
            {!isHome && <div className="whyus-reason-icon">{reason.icon}</div>}
            <h3 className="whyus-reason-title">{reason.title}</h3>
            <p className="whyus-reason-text">{reason.text}</p>
          </div>
        ))}
      </div>

      <div className="whyus-cta">
        <h2 className="whyus-cta-title">Έτοιμοι να ξεκινήσουμε το έργο σας;</h2>
        <p className="whyus-cta-text">
          Πείτε μας λίγα λόγια για το έργο σας και θα επικοινωνήσουμε άμεσα
          μαζί σας.
        </p>
        <Link to="/contact" className="btn">
          Επικοινωνήστε μαζί μας
        </Link>
      </div>
    </section>
  );
}

export default WhyUs;
