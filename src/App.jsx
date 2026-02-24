import Navbar from "./components/Navbar"
import Stats from './components/Stats'
import BusinessTypes from "./components/BusinessTypes"
import AITeam from "./components/AITeam"
import AgentOverview from "./components/AgentOverview"
import Testimonials from "./components/Testimonials"
import Pricing from "./components/Pricing"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"
import InfiniteScroller from "./components/infiniteScroller"
// import Hero from "./components/Hero"

const WhatsAppIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.856L.057 23.885l6.197-1.424A11.932 11.932 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.8-.53-5.38-1.456l-.385-.228-3.99.916.952-3.893-.25-.4A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
)

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#25D366" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
    <path d="M8 5v14l11-7z"/>
  </svg>
)

const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
)
const heroCards = [
  {
    id: 'gbp',
    label: 'Gets You More Leads from Google',
    badge: 'Google Business Profile',
    badgeIcon: <GoogleIcon />,
    bg: 'linear-gradient(135deg, #fff7ed 0%, #fef3c7 100%)',
    img: 'https://storage.googleapis.com/grexa-ai-website-assets/manual-uploads/gbp-agent.webp',
  },
  {
    id: 'lead',
    label: 'Captures, Connects and Converts from leads',
    badge: 'Lead Conversion',
    badgeColor: '#7c3aed',
    bg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
    img: 'https://storage.googleapis.com/grexa-ai-website-assets/manual-uploads/lead-conversion-agent.webp',
  },
  {
    id: 'chat',
    label: '              Chats With Your Customers 24/7             ',
    badge: 'WhatsApp Chat',
    badgeColor: '#25D366',
    bg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
    img: 'https://storage.googleapis.com/grexa-ai-website-assets/manual-uploads/whatsapp-chat-agent.webp',
  },
  {
    id: 'mkt',
    label: 'Increases Repeat Sales & Google Reviews',
    badge: 'WhatsApp Marketing',
    badgeColor: '#25D366',
    bg: 'linear-gradient(135deg, #fffbeb 0%, #fef9c3 100%)',
    img: 'https://storage.googleapis.com/grexa-ai-website-assets/manual-uploads/whatsapp-marketing-agent.webp',
  },
]

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-glow" />
      <div className="container hero-inner">
        <div className="hero-tag">
          <span className="ai-spark">✦</span> Grow Faster with AI
        </div>
        <h1 className="hero-h1">
          Your All-in-One Marketing AI Platform<br/>
          <span className="hero-gradient">that Delivers Real Revenue</span>
        </h1>
        <p className="hero-sub">Trusted by <strong>60,000+</strong> business owners</p>

        <div className="hero-ctas">
          <a href="https://wa.link/dxl3vx" target="_blank" rel="noreferrer" className="wa-btn wa-outline">
            <WhatsAppIcon size={18}/>
            Free AI Google Profile Booster
          </a>
          <a href="https://api.whatsapp.com/send?phone=918433662884&text=Hi%2C%20Help%20me%20boost%20my%20business%20growth" target="_blank" rel="noreferrer" className="wa-btn">
            <WhatsAppIcon size={18}/>
            Book Free Demo
          </a>
        </div>

        <div className="hero-cards">
          {heroCards.map((card, i) => (
            <div key={card.id} className="hero-card" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <div className="hero-card-badge">
                {card.badgeIcon && card.badgeIcon}
                {!card.badgeIcon && card.badgeColor && (
                  <WhatsAppIcon size={14} />
                )}
                <span style={{ color: card.badgeColor || '#4285F4' }}>{card.badge}</span>
                <span className="ai-tag">✦ AI Agent</span>
              </div>
              <div className="hero-card-visual" style={{ background: card.bg }}>
                <img
                  src={card.img}
                  alt={card.label}
                  loading="lazy"
                  onError={e => { e.target.style.opacity = 0 }}
                />
              </div>
              <p className="hero-card-label">{card.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero/>
        <Stats />
         <AgentOverview />
        <BusinessTypes />
        <AITeam />
        <Testimonials />
        
      <InfiniteScroller /> 
        <Pricing />
        <FinalCTA />
       
      </main>
      <Footer />
    </>
  )
}

export default App