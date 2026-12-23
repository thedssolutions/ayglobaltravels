import { content, images } from "../data/content";

export default function Hero() {
  const { heading, text, button } = content.hero;

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>{heading}</h1>
          <p>{text}</p>
          <a className="btn" href="#">{button}</a>
        </div>
        <img className="hero-img" src={images.hero} alt="" fetchPriority="high" />
      </div>
    </section>
  );
}
