import React from "react";

const testimonials = [
  {
    name: "Rudraksha Mishra",
    role: "Founder, RM Travels",
    text: "Before Grexa, we were getting 2–3 leads a month. Now we rank daily and receive constant inquiries.",
  },
  {
    name: "Priti Gupta",
    role: "Owner, Glow & Glam",
    text: "Our inbound leads tripled in 60 days. No more cold outreach.",
  },
  {
    name: "Rahul Mehta",
    role: "Founder, TechBridge",
    text: "We went from invisible to dominating Maps search in our area.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="testimonial-header">
        <h2>Real Stories, Real Results</h2>
        <p>See how businesses are growing with Grexa AI</p>
      </div>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <p className="testimonial-text">“{item.text}”</p>
            <div className="testimonial-footer">
              <h4>{item.name}</h4>
              <span>{item.role}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="testimonial-dots">
        <span></span>
        <span className="active"></span>
        <span></span>
      </div>
    </section>
  );
}