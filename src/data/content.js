// const IMG = "https://ayglobaltravelsllp.com/wp-content/uploads/2026/10";
// const IMG = "/public/img"; // for local
const IMG = "/img";
export const images = {
  logo: `${IMG}/Air-fare-Logo.png`,
  hero: `${IMG}/1790779080-Kyoto.webp`,
  avatar: `${IMG}/team3.webp`,
  gallery: [
    `${IMG}/1790779628-Tokyo.webp`,
    `${IMG}/1790779003-Kanazawa.webp`,
    `${IMG}/1790779574-Shirakawa-Go.webp`,
    `${IMG}/1790778909-Hiroshima.webp`,
  ],
};

const SERVICE_TEXT =
  "A short description of the service and how the visitor will benefit from it.";

export const content = {
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Contact", href: "/Contact" },
    { label: "Blogs", href: "/Blogs" },
  ],

  hero: {
    heading: "This Headline Grabs Visitors’ Attention",
    text: "A short description introducing visitors to your business and the services you offer",
    button: "Contact us",
  },

  about: {
    title: "About Us",
    text:
      "Use this section to describe your company and the services you offer. You could share your company’s story and details about why you are in business. The goal is to create a connection with the visitor and give them confidence to work with you.",
    button: "Learn more",
  },

  services: {
    title: "Our Services",
    subtitle: "This text briefly introduces visitors to your main services.",
    items: [
      { title: "Service 1", text: SERVICE_TEXT, image: `${IMG}/1790779487-Shibuya-Crossing.webp` },
      { title: "Service 2", text: SERVICE_TEXT, image: `${IMG}/1790779404-Osaka.webp` },
      { title: "Service 3", text: SERVICE_TEXT, image: `${IMG}/1790779179-Mount-Fuji.webp` },
      { title: "Service 4", text: SERVICE_TEXT, image: `${IMG}/1790779404-Osaka.webp` },
    ],
  },

  whyChoose: {
    title: "Why Choose Us",
    items: ["benefit 1", "benefit 2", "benefit 3", "benefit 4"].map((title) => ({
      title,
      text: "A short description of the benefit.",
    })),
  },

  testimonials: {
    title: "Client Testimonials",
    items: [1, 2, 3].map(() => ({
      quote:
        "A testimonial from a client who benefited from your product or service. Testimonials can be a highly effective way of establishing credibility and increasing your company's reputation.",
      name: "Client Name",
      avatar: images.avatar,
    })),
  },

  cta: {
    title: "A Title to Turn the Visitor Into a Lead",
    text: "Use this short paragraph to explain how you will deliver this benefit to the visitor if they decide to work with you.",
    button: "Learn more",
  },

  contact: ["123-456-7890", "123 Main Street, New York, NY 10001", "Mon-Fri 9:00AM - 5:00PM"],
};
