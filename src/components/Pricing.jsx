import { pricingPlans } from "../data/pricingPlans"
import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <h2 className="section-h2 center">One Simple Pricing for All AI Agents</h2>

        <div className="pricing-grid">
          {pricingPlans.map((plan, i) => (
            <div key={i} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}

              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                {plan.price}<span>{plan.period}</span>
              </div>

              <p className="plan-desc">{plan.desc}</p>

              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  <li key={j}>{f}</li>
                ))}
              </ul>

              <a
                href="https://api.whatsapp.com/send?phone=918433662884"
                target="_blank"
                rel="noreferrer"
                className={`plan-cta ${plan.popular ? 'wa-btn' : 'plan-cta-outline'}`}
              >
                {plan.popular && <WhatsAppIcon size={16} />}
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}