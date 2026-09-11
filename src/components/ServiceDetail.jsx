import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { services } from "../data/services";
import Reveal from "./Reveal";
import "../styles/ServiceDetail.css";

function ServiceDetail() {
  const { slug } = useParams();
  const index = services.findIndex((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (index === -1) {
    return <Navigate to="/services" replace />;
  }

  const service = services[index];
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];

  // Se 5 i 6 kartes to auto-fit spaei asximo (n-1 pano / 1 kato) se merikes
  // othones. Ta modifiers auta bazoun rita breakpoints gia isorropimeno grid.
  const gridModifier = { 5: " sd-grid--five", 6: " sd-grid--six" }[
    service.features.length
  ] || "";

  return (
    <>
      <section className="sd-hero">
        <div className="sd-hero-inner">
          <Link to="/services" className="sd-back">
            <span className="sd-back-arrow" aria-hidden="true">←</span>
            Όλες οι υπηρεσίες
          </Link>
          <p className="sd-eyebrow">
            Υπηρεσία {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="sd-title">{service.title}</h1>
          <p className="sd-intro">{service.longIntro}</p>
          <Link to="/contact" className="sd-cta">
            Ζήτησε προσφορά
          </Link>
        </div>
      </section>

      <Reveal>
        <section className="sd-features">
          <div className="sd-inner">
            {service.details && (
              <div className="sd-details">
                {service.details.map((detail) => (
                  <div className="sd-detail" key={detail.label}>
                    <span className="sd-detail-label">{detail.label}</span>
                    <p>{detail.text}</p>
                  </div>
                ))}
              </div>
            )}
            <h2 className="sd-heading">Τι περιλαμβάνει</h2>
            <div className={`sd-grid${gridModifier}`}>
              {service.features.map((feature) => (
                <div className="sd-feature" key={feature.title}>
                  <span className="sd-feature-check" aria-hidden="true">
                    ✓
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="sd-process">
          <div className="sd-inner">
            <h2 className="sd-heading">Πώς δουλεύουμε</h2>
            <ol className="sd-steps">
              {service.process.map((step, stepIndex) => (
                <li className="sd-step" key={step.title}>
                  <span className="sd-step-num">
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </Reveal>

      <nav className="sd-nav" aria-label="Πλοήγηση υπηρεσιών">
        <Link to={`/services/${prev.slug}`} className="sd-nav-link sd-prev">
          <span>← Προηγούμενη</span>
          <strong>{prev.title}</strong>
        </Link>
        <Link to={`/services/${next.slug}`} className="sd-nav-link sd-next">
          <span>Επόμενη →</span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </>
  );
}

export default ServiceDetail;
