import Header from "./components/Header";
import Hero from "./components/Hero";
import TravelBookingWidget from "./components/TravelBookingWidget";
import { About, Services, WhyChoose, Testimonials, CallToAction } from "./components/Sections";
import Footer from "./components/Footer";
import "./styles/site.css";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />

      <main id="content">
        <section className="booking-section" id="home">
          <div className="container">
            <TravelBookingWidget />
          </div>
        </section>

        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Testimonials />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}
