import React, { useState } from "react";
import "./App.css";

function Navbar({ onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">LOGO</div>

      {/* Hamburger button */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li onClick={() => { onMenuClick("Home"); setMenuOpen(false); }}>Home</li>
        <li onClick={() => { onMenuClick("About"); setMenuOpen(false); }}>About</li>
        <li onClick={() => { onMenuClick("Blogs"); setMenuOpen(false); }}>Blogs</li>
        <li onClick={() => { onMenuClick("Services"); setMenuOpen(false); }}>Services</li>
        <li onClick={() => { onMenuClick("Contact"); setMenuOpen(false); }}>Contact</li>
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2025 My Website. All Rights Reserved.</p>
    </footer>
  );
}

function App() {
  const [page, setPage] = useState("Home");

  return (
    <div className="App">
      <Navbar onMenuClick={setPage} />
      <main className="main-content">
        <h1>{page}</h1>
      </main>
      <Footer />
    </div>
  );
}

export default App;



