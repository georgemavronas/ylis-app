import { useState } from "react";
import "../styles/Navbar.css";

const navLinks = ["About", "Services", "Contact"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      {/* Logo */}
      <a href="#top" className="navbar-logo">
        <span className="navbar-logo-icon">▲</span>
        <span className="navbar-logo-text">YLIS</span>
      </a>

      <nav className={menuOpen ? "navbar-links open" : "navbar-links"}>
        {navLinks.map((link) => (
          <a
            key={link}
            href={"#" + link.toLowerCase()}
            className="navbar-link"
            onClick={() => setMenuOpen(false)} 
          >
            {link}
          </a>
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