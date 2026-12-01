import { TESTIMONIALS } from '../data/landingData'
import { StarIcon } from './Icons'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-lavender">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Customer Stories</span>
          <h2 className="section-title">
            Loved by teams shipping high-growth products
          </h2>
          <div className="rating-pill" aria-label="Rated 4.9 out of 5 across 1,200 plus teams">
            <span className="rating-stars" aria-hidden="true">
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
            </span>
            <span>4.9 / 5 average rating from 1,200+ SaaS teams</span>
          </div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-top">
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </div>
                <span className="testimonial-metric">{item.metric}</span>
              </div>

              <blockquote className="testimonial-quote">
                “{item.quote}”
              </blockquote>

              <div className="testimonial-author">
                <div className="author-avatar" aria-hidden="true">
                  {item.initials}
                </div>
                <div>
                  <strong className="author-name">{item.author}</strong>
                  <p className="author-role">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
