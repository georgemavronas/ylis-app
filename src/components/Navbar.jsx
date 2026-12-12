import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const navLinks = [
  { label: "Σχετικά με εμάς", to: "/about" },
  { label: "Υπηρεσίες", to: "/services" },
  { label: "Επικοινωνία", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="navbar-logo">
        <img src={`${import.meta.env.BASE_URL}ylis_main_logo.svg`} alt="YLIS" className="navbar-logo-img" />
      </Link>

      <nav className={menuOpen ? "navbar-links open" : "navbar-links"}>
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className="navbar-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Burger menu gia kinita k tablet*/}
      <button
        className={menuOpen ? "navbar-burger open" : "navbar-burger"}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}

export default Navbar;