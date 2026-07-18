import ServiceCard from "./ServiceCard";
import "../styles/Services.css";

const services = [
  {
    icon: "🏗️",
    title: "Υπηρεσία #1",
    text: "Mini perigrafi apo yphresia 1",
  },
  {
    icon: "🔨",
    title: "Υπηρεσία #2",
    text: "Mini perigrafi apo yphresia 2",
  },
  {
    icon: "📐",
    title: "Υπηρεσία #3",
    text: "Mini perigrafi apo yphresia 3",
  },
  {
    icon: "🚧",
    title: "Υπηρεσία #4",
    text: "Mini perigrafi apo yphresia 4",
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <p className="services-eyebrow">Υπηρεσίες</p>
        <h2 className="services-title">Τι κάνουμε</h2>
        <p className="services-subtitle">
          Από τη μελέτη έως την παράδοση, αναλαμβάνουμε κάθε φάση του έργου
          σας με συνέπεια και τεχνογνωσία.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            icon={service.icon}
            title={service.title}
            text={service.text}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
