import { Link } from "react-router-dom";
import { services } from "../data/services";
import "../styles/Footer.css";

const footerColumns = [
  {
    heading: "Υπηρεσίες",
    links: services.map((service) => ({
      label: service.title,
      to: `/services/${service.slug}`,
    })),
  },
  {
    heading: "Εταιρία",
    links: [
      { label: "Σχετικά", to: "/about" },
      { label: "Υπηρεσίες", to: "/services" },
      { label: "Επικοινωνία", to: "/contact" },
    ],
  },
];

const socials = [
  { label: "LinkedIn", href: "#" },
];

function Footer() {

  return (
    <footer className="footer" id="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo-badge">
            <img src={`${import.meta.env.BASE_URL}ylis_main_logo.svg`} alt="YLIS" className="footer-logo" />
          </span>
          <p className="footer-tagline">
            Χτίζουμε κτίρια και υποδομές με ακρίβεια, αξιοπιστία και σεβασμό
            στον χρόνο σας.
          </p>
          <div className="footer-social">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="footer-social-link"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((column) => (
          <div className="footer-col" key={column.heading}>
            <h4>{column.heading}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-col">
          <h4>Επικοινωνία</h4>
          <ul className="footer-contact">
            <li>Πλαστήρα Νικόλαου 24<br/> Νέα Σμύρνη Αττική 17121</li>

            <li>
              <a href="tel:2103000235">2103000235</a>
            </li>
            <li>
              <a href="mailto:info@ylis.gr">info@ylis.gr</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 YLIS. Με επιφύλαξη παντός δικαιώματος.</p>
      </div>
    </footer>
  );
}

export default Footer;
