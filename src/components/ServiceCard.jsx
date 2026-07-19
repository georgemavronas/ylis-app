import "../styles/ServiceCard.css";

function ServiceCard({ title, text }) {
  return (
    <div className="service-card">
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-text">{text}</p>
    </div>
  );
}

export default ServiceCard;
