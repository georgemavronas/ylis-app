import { Link } from "react-router-dom";
import "../styles/Footer.css";

const footerColumns = [
  {
    heading: "Υπηρεσίες",
    links: [
      { label: "Πώληση Ακινήτων", to: "/services" },
      { label: "Ποιότητα, Ασφάλεια και Κανονιστική Συμμόρφωση Έργων", to: "/services" },
      { label: "Διοίκηση και Διαχείριση Τεχνικών Έργων", to: "/services" },
      { label: "Τεχνικός Σχεδιασμός, Μελέτες και Αδειοδοτήσεις", to: "/services" },
      { label: "Κατασκευή και Ανάπτυξη Ακινήτων", to: "/services" },
    ],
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
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo-badge">
            <img src="/logo.png" alt="YLIS" className="footer-logo" />
          </span>
          <p className="footer-tagline">
            Χτίζουμε κτίρια και υποδομές με ακρίβεια, αξιοπιστία και σεβασμό
            στον χρόνο σας.
          </p>
          <div className="footer-social">
            {socials.map((social) => (
              <a key={social.label} href={social.href} className="footer-social-link">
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
            <li>ΔΙΕΥΘΥΝΗΗΗ</li>
            <li>
              <a href="tel:ΤΗΛΕΦΩΝΟΟΟ">ΤΗΛΕΦΩΝΟΟΟ</a>
            </li>
            <li>
              <a href="mailto:EMAIL@ylis.gr">EMAIL@ylis.gr</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} YLIS. Με επιφύλαξη παντός δικαιώματος.</p>
      </div>
    </footer>
  );
}

export default Footer;
