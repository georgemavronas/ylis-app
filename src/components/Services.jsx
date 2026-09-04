import { Link } from "react-router-dom";
import ServiceCard from "./ServiceCard";
import ScrollArrow from "./ScrollArrow";
import { services } from "../data/services";
import "../styles/Services.css";

function Services({ variant = "page" }) {
  const isHome = variant === "home";

  return (
    <section className="services" id="services">
      <div className="services-header">
        <p className="services-eyebrow">Υπηρεσίες</p>
        <h2 className="services-title">Τι κάνουμε</h2>
        <p className="services-subtitle">
          Από τη μελέτη έως την παράδοση, αναλαμβάνουμε κάθε φάση του έργου
          σας με συνέπεια και τεχνογνωσία. Επιλέξτε μια υπηρεσία για να τη
          δείτε αναλυτικά.
        </p>
      </div>

      <div className={isHome ? "services-grid services-grid--compact" : "services-grid"}>
        {services.map((service, index) => (
          <ServiceCard
            key={service.slug}
            service={service}
            index={index}
            compact={isHome}
          />
        ))}
      </div>

      {isHome && (
        <div className="services-cta">
          <Link to="/services" className="btn">
            Μετάβαση στις Υπηρεσίες
          </Link>
        </div>
      )}

      {isHome && <ScrollArrow to="#about" label="Μετάβαση στο Γιατί εμάς" />}
    </section>
  );
}

export default Services;
