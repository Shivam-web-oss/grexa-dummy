import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <div className="final-cta-box">
          <div className="final-cta-glow" />
          <h2 className="final-h2">Ready to Grow Your Business with AI?</h2>
          <p className="final-sub">
            Join 60,000+ business owners who trust Grexa AI to drive real revenue.
          </p>

          <div className="final-btns">
            <a
              href="https://wa.link/dxl3vx"
              target="_blank"
              rel="noreferrer"
              className="wa-btn wa-outline-white"
            >
              <WhatsAppIcon size={18} /> Free AI Google Profile Booster
            </a>

            <a
              href="https://api.whatsapp.com/send?phone=918433662884"
              target="_blank"
              rel="noreferrer"
              className="wa-btn"
            >
              <WhatsAppIcon size={18} /> Book Free Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}