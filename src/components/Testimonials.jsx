import { useState } from "react"
import { testimonials } from "../data/testimonials"
import StarIcon from "./icons/StarIcon"
import PlayIcon from "./icons/PlayIcon"

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-h2 center">
          Voices of Real Business Owners
        </h2>

        <div className="testimonial-featured">
          <div className="testimonial-img-wrap">
            <img
              src={testimonials[active].img}
              alt={testimonials[active].name}
              className="testimonial-img"
            />
            <div className="play-btn">
              <PlayIcon />
            </div>
          </div>

          <div className="testimonial-content">
            <div className="stars">
              {[...Array(testimonials[active].stars)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            <p className="testimonial-text">
              "{testimonials[active].text}"
            </p>

            <div className="testimonial-author">
              <strong>{testimonials[active].name}</strong>
              <span>{testimonials[active].role}</span>
            </div>
          </div>
        </div>

        <div className="testimonial-thumbs">
          {testimonials.map((t, i) => (
            <button
              key={i}
              className={`thumb-btn ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              <img src={t.img} alt={t.name} />
              <div className="thumb-play">
                <PlayIcon />
              </div>
              <span className="thumb-name">{t.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}