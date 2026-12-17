import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatbotWrapper from "@/components/ChatbotWrapper";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://janakaeranda.konx.cc/#person",
      name: "Janaka Eranda",
      url: "https://janakaeranda.konx.cc",
      image: "https://janakaeranda.konx.cc/images/profile.png",
      jobTitle: "Full Stack Developer & AI Engineer",
      description:
        "Software Engineering undergraduate at the University of Kelaniya, Sri Lanka, building Full Stack web applications, AI-powered solutions, and IoT systems.",
      email: "mailto:kkdjanakaeranda@gmail.com",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Kelaniya",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "LK",
      },
      sameAs: [
        "https://github.com/kkdjanakaeranda",
        "https://linkedin.com/in/kkdjanakaeranda",
      ],
      knowsAbout: [
        "Full Stack Development",
        "Artificial Intelligence",
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
        "IoT Systems",
        "Rust",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://janakaeranda.konx.cc/#website",
      url: "https://janakaeranda.konx.cc",
      name: "Janaka Eranda Portfolio",
      description:
        "Portfolio of Janaka Eranda, a Full Stack Developer & AI Engineer from Sri Lanka.",
      author: {
        "@id": "https://janakaeranda.konx.cc/#person",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ChatbotWrapper />
    </>
  );
}