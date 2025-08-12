import React, { useEffect, useState } from "react";
import logo1 from "../assets/images/logo1.webp";
import '../assets/css/nav.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Login from "./login";
import { NavLink, Link} from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light fixed-top px-4${scrolled ? " scrolled" : ""}`}
      style={{
        backgroundColor: scrolled
          ? "rgba(255, 255, 255, 0.95)"
          : "rgba(0, 0, 0, 0.08)",
        backdropFilter: "blur(8px)",
        transition: "background-color 0.4s ease",
      }}
    >
      <div className="container-fluid">
        {/* Logo & Title */}
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img src={logo1} alt="Logo" width="40" height="40" className="me-2" />
          <span
            className="fw-bold text-uppercase"
            style={{ color: scrolled ? "black" : "white", fontSize: "20px" }}
          >
            Digital Library
          </span>
        </a>

        {/* Toggle button for small screens */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} style={({ isActive }) => ({ color: scrolled ? "black" : "white", fontWeight: "bold", marginRight: 20, borderBottom: isActive ? "2px solid #ffc107" : "none" })}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="#" className="nav-link" style={{ color: scrolled ? "black" : "white", fontWeight: "bold", marginRight: 20 }}>
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="#" className="nav-link" style={{ color: scrolled ? "black" : "white", fontWeight: "bold", marginRight: 20 }}>
                View Books
              </NavLink>
            </li>
            <li className="nav-item">
              <Link to="/login" className="nav-link" style={{ color: scrolled ? "black" : "white", fontWeight: "bold", marginRight: 20 }}>
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
