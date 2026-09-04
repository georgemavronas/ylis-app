import ServiceCard from "./ServiceCard";
import ScrollArrow from "./ScrollArrow";
import { services } from "../data/services";
import "../styles/Services.css";

function Services({ variant = "page" }) {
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

      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} />
        ))}
      </div>

      {variant === "home" && (
        <ScrollArrow to="#about" label="Μετάβαση στο Γιατί εμάς" />
      )}
    </section>
  );
}

export default Services;
