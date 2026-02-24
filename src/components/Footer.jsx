import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function Footer() {
  return (
   <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#7c3aed"/>
                <path d="M8 16C8 11.58 11.58 8 16 8C18.21 8 20.21 8.89 21.66 10.34L19.54 12.46C18.63 11.55 17.38 11 16 11C13.24 11 11 13.24 11 16C11 18.76 13.24 21 16 21C18.42 21 20.44 19.32 20.9 17.07H16V14.07H24V16C24 20.42 20.42 24 16 24C11.58 24 8 20.42 8 16Z" fill="white"/>
              </svg>
              <span>grexa</span>
            </div>
            <p className="footer-tagline">Your All-in-One Marketing AI Platform for Local Business Growth</p>
            <a href="https://api.whatsapp.com/send?phone=918433662884" target="_blank" rel="noreferrer" className="wa-btn" style={{ marginTop: 16, width: 'fit-content' }}>
              <WhatsAppIcon size={16}/> Book Free Demo
            </a>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Product</h4>
              <a href="#feature-list">How it Works</a>
              <a href="#pricing">Pricing</a>
              <a href="#">Features</a>
            </div>
            <div className="footer-col">
              <h4>AI Agents</h4>
              <a href="#gbp-agent">Google Business Profile AI</a>
              <a href="#lead-conversion-agent">Lead Conversion AI</a>
              <a href="#whatsapp-chat-agent">WhatsApp Chat AI</a>
              <a href="#promotional-marketing-agent">WhatsApp Marketing AI</a>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-col">
              <h4>Businesses</h4>
              <a href="#">Gym & Fitness</a>
              <a href="#">Doctors & Clinics</a>
              <a href="#">Salon Owners</a>
              <a href="#">Restaurants</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Grexa AI. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}