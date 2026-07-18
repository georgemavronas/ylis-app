import { Link } from "react-router-dom";
import "../styles/WhyUs.css";

const reasons = [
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

function WhyUs() {
  return (
    <section className="whyus" id="about">
      <div className="whyus-header">
        <p className="whyus-eyebrow">Γιατί εμάς</p>
        <h2 className="whyus-title">Χτίζουμε με αξιοπιστία</h2>
      </div>

      <div className="whyus-reasons">
        {reasons.map((reason) => (
          <div className="whyus-reason" key={reason.title}>
            <div className="whyus-reason-icon">{reason.icon}</div>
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
          Ζήτησε προσφορά
        </Link>
      </div>
    </section>
  );
}

export default WhyUs;
