import { businesses } from "../data/businesses"
import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function BusinessTypes() {
  return (
    <section className="biz-section" id="business-types">
      <div className="container">
        <h2 className="section-h2 center">Built for Small Business Owners</h2>
        <p className="section-sub center">
          You focus on your craft and leave the hassle of growth marketing to Grexa AI
        </p>

        <div className="biz-grid">
          {businesses.map((b, i) => (
            <a key={i} href="#" className="biz-card">
              <div className="biz-img-wrap">
                <img
                  src={b.img}
                  alt={b.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.parentNode.innerHTML = `<span class="biz-emoji">${b.emoji}</span>`
                  }}
                />
              </div>
              <span className="biz-name">{b.name}</span>
            </a>
          ))}
        </div>

        <p className="biz-more">And many more businesses like yours</p>

        <div className="center-flex" style={{ marginTop: 32 }}>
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
    </section>
  )
}