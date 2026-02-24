import { aiAgents } from "../data/aiAgents"
import WhatsAppIcon from "./icons/WhatsAppIcon"

export default function AITeam() {
  return (
    <section className="ai-team-section">
      <div className="container">
        <h2 className="section-h2 center">
          Meet Your Digital Marketing AI Team
        </h2>

        <div className="ai-agents-list">
          {aiAgents.map((agent) => (
            <div key={agent.id} className="ai-agent-row">

              {/* IMAGE */}
              <div className="ai-agent-img-wrap">
                <img
                  src={agent.img}
                  alt={agent.title}
                  loading="lazy"
                  className="ai-agent-img"
                />
                <div
                  className="ai-agent-img-glow"
                  style={{ background: agent.color + "22" }}
                />
              </div>

              {/* INFO */}
              <div className="ai-agent-info">

                <div
                  className="ai-agent-badge"
                  style={{
                    background: agent.badgeBg,
                    color: agent.color,
                    borderColor: agent.color + "40",
                  }}
                >
                  {agent.badge}
                  <span
                    style={{
                      background: agent.color + "18",
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "11px",
                    }}
                  >
                    ✦ AI Agent
                  </span>
                </div>

                <h3 className="ai-agent-title">
                  {agent.title}
                </h3>

                <a
                  href="https://api.whatsapp.com/send?phone=918433662884"
                  target="_blank"
                  rel="noreferrer"
                  className="wa-btn"
                  style={{ width: "fit-content", marginTop: 10 }}
                >
                  <WhatsAppIcon size={16} /> Book Free Demo
                </a>

                <ul className="ai-features">
                  {agent.features.map((f, i) => (
                    <li key={i} className="ai-feature-item">
                      <span className="feature-icon">{f.icon}</span>
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}