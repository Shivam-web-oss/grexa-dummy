import { useState, useEffect } from "react"
import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        
        <a href="/" className="nav-logo">
           <img
               src="/GrexaLogoOnWhite.svg"
               alt="grexa logo"
               style={{ width: "100px", height: "100px" }}
           />
         </a>
        <ul className="nav-links">
          <li><a href="#feature-list">How it Works</a></li>
          <li><a href="#footer">About Us</a></li>
          <li><a href="#business-types">Careers</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>

        <button className="demo-btn">
          Book Free Demo
        </button>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <a href="#feature-list" onClick={() => setMenuOpen(false)}>How it Works</a>
          <a href="#" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#" onClick={() => setMenuOpen(false)}>Careers</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>

          <a
            href="https://api.whatsapp.com/send?phone=918433662884"
            target="_blank"
            rel="noreferrer"
            className="wa-btn"
            style={{ marginTop: 8 }}
          >
            <WhatsAppIcon size={16} /> Book Free Demo
          </a>
        </div>
      )}
    </nav>
  )
}