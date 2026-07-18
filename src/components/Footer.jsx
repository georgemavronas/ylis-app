import "../styles/Footer.css";

const footerColumns = [
  {
    heading: "Υπηρεσίες",
    links: [
      { label: "Υπηρεσία #1", href: "" },
      { label: "Υπηρεσία #2", href: "" },
      { label: "Υπηρεσία #3", href: "" },
      { label: "Υπηρεσία #4", href: "" },
    ],
  },
  {
    heading: "Εταιρία",
    links: [
      { label: "Σχετικά", href: "" },
      { label: "Υπηρεσίες", href: "" },
      { label: "Επικοινωνία", href: "" },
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
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-logo">
            <span className="footer-logo-icon">▲</span>YLIS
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
                  <a href={link.href}>{link.label}</a>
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
