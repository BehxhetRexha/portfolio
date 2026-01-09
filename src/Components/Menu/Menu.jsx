import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Menu.css";

function Menu() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="menu">
      <div className="logo">Behxhet Rexha</div>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {location.pathname !== "/about" ? (
          <Link to="/about" onClick={() => setOpen(false)}>
            About
          </Link>
        ) : (
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
        )}

        <a href="#projects" onClick={() => setOpen(false)}>
          Projects
        </a>
        <a href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
      </div>

      <div
        className={`hamburger ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Menu;
