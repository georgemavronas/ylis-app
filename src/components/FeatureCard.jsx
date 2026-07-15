import "../styles/FeatureCard.css";

function FeatureCard({ icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-card-header">
        <span className="feature-card-icon">{icon}</span>
        <h3 className="feature-card-title">{title}</h3>
      </div>
      <p className="feature-card-text">{text}</p>
    </div>
  );
}

export default FeatureCard;
