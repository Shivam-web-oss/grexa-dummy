import WhatsAppIcon from "./icons/WhatsAppIcon"
import GoogleIcon from "./icons/GoogleIcon"

export default function AgentOverview() {
  const agents = [
    {
      name: "Google Business Profile AI",
      icon: <GoogleIcon />,
      color: "#4285F4",
      desc: "Gets you more leads from Google",
    },
    {
      name: "Lead Conversion AI",
      icon: <span style={{ fontSize: 16 }}>🎯</span>,
      color: "#7c3aed",
      desc: "Captures & converts leads",
    },
    {
      name: "WhatsApp Chat AI",
      icon: <WhatsAppIcon size={16} />,
      color: "#25D366",
      desc: "Chats with customers 24/7",
    },
    {
      name: "WhatsApp Marketing AI",
      icon: <WhatsAppIcon size={16} />,
      color: "#25D366",
      desc: "Drives repeat sales & reviews",
    },
  ]

  return (
    <section className="agent-overview" id="feature-list">
      <div className="container">
        <h2 className="section-h2 center">
          Team of AI Agents that work for your<br />
          Business Growth
        </h2>

        <div className="agent-overview-cta center-flex" style={{ marginTop: 24 }}>
          <a
            href="https://api.whatsapp.com/send?phone=918433662884"
            target="_blank"
            rel="noreferrer"
            className="wa-btn"
          >
            <WhatsAppIcon size={18} /> Book Free Demo
          </a>
        </div>

        <div className="agent-mockup">
          <div className="mockup-card">
            <div className="mockup-agent-list">
              {agents.map((a, i) => (
                <div className="mockup-agent" key={i}>
                  <div
                    className="mockup-agent-icon"
                    style={{ color: a.color }}
                  >
                    {a.icon}
                  </div>
                  <div>
                    <div className="mockup-agent-name">{a.name}</div>
                    <div className="mockup-agent-desc">{a.desc}</div>
                  </div>
                  <div className="mockup-agent-status">
                    <span className="status-dot" />
                    Active
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}