import { content, images } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <a className="site-title" href="/">AyGlobalTravelsLLP</a>
        {/* <img className="footer-logo" src={images.logo} alt="GlobalAirs logo" loading="lazy" /> */}
          <nav className="footer-nav" aria-label="Footer menu">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <ul className="footer-contact">
          {content.contact.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className="social">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Twitter">X</a>
        </div>

      

        <p className="copyright">© All Rights Reserved.</p>
      </div>
    </footer>
  );
}
