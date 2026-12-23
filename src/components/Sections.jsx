import { content, images } from "../data/content";
function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}

export function About() {
  const { title, text, button } = content.about;
  return (
    <Section className="about-section" id="about-us">
      <div className="about-grid">
        <div className="about-collage">
          {images.gallery.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className={`about-img about-img-${i + 1}`}
            />
          ))}
        </div>

        <div className="about-copy">
          <h2 className="about-title">{title}</h2>
          <p className="about-text">{text}</p>
          <a className="about-btn" href="#">{button}</a>
        </div>
      </div>
    </Section>
  );
}

export function Services() {
  const { title, subtitle, items } = content.services;
  return (
    <Section id="services">
      <h2 className="section-title">{title}</h2>
      <p className="section-subtitle">{subtitle}</p>

      <div className="service-grid">
        {items.map((s, i) => (
          <article className="service-card" key={i}>
            <a className="service-img" href="#" tabIndex={-1}>
              <img src={s.image} alt="" loading="lazy" />
            </a>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function WhyChoose() {
  const { title, items } = content.whyChoose;
  return (
    <Section className="dark">
      <h2 className="section-title">{title}</h2>

      <div className="benefit-grid">
        {items.map((b) => (
          <div className="benefit" key={b.title}>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  const { title, items } = content.testimonials;
  return (
    <Section className="alt">
      <h2 className="section-title">{title}</h2>

      <div className="testimonial-grid">
        {items.map((t, i) => (
          <figure className="testimonial" key={i}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption className="testimonial-author">
              <img src={t.avatar} alt="" loading="lazy" />
              <strong>{t.name}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function CallToAction() {
  const { title, text, button } = content.cta;
  return (
    <Section className="cta" id="contact">
      <h2 className="section-title">{title}</h2>
      <p className="section-text">{text}</p>
      <a className="btn" href="#">{button}</a>
    </Section>
  );
}
