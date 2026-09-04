import { Link } from "react-router-dom";
import "../styles/ServiceCard.css";

function ServiceCard({ service, index, compact = false }) {
  if (compact) {
    return (
      <Link to={`/services/${service.slug}`} className="service-tile">
        <h3 className="service-tile-title">{service.title}</h3>
      </Link>
    );
  }

  return (
    <Link to={`/services/${service.slug}`} className="service-card">
      <span className="service-card-number">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="service-card-body">
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-text">{service.shortText}</p>
      </span>

      <span className="service-card-arrow" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

export default ServiceCard;
