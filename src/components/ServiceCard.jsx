import "../styles/ServiceCard.css";

function ServiceCard({ icon, title, text }) {
  return (
    <div className="service-card">
      <div className="service-card-icon">{icon}</div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-text">{text}</p>
    </div>
  );
}

export default ServiceCard;
