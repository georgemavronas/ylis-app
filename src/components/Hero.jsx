import FeatureCard from "./FeatureCard";
import "../styles/Hero.css";


const features = [
  {
    icon: "⚙️",
    title: "card 1",
    text: "info of card 1",
  },
  {
    icon: "🏠",
    title: "card 2",
    text: "info of card 2",
  },
  {
    icon: "⚙️",
    title: "card 3",
    text: "info of card 3",
  },
  {
    icon: "🏠",
    title: "card 4",
    text: "info of card 4",
  },
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Edw tha mpei
          <br />
          kapoio moto / quote pou theloyme
        </h1>

        <p className="hero-subtitle">
          synexizoume me ligo perissotero info gia to parapanw quote
        </p>

        <div className="hero-arrow">↓</div>
      </div>

      <div className="hero-image-wrapper">
        <img
          src="/building.svg"
          alt="Σύγχρονο κτίριο της YLIS"
          className="hero-image"
        />

        <div className="hero-slider">
          <span className="hero-slider-number">01</span>
          <span className="hero-slider-line"></span>
          <span className="hero-slider-number">03</span>
        </div>
      </div>

      <div className="hero-cards">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            text={feature.text}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
