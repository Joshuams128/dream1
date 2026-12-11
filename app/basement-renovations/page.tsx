import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Basement renovations",
  description: "Basement renovations in Durham Region: family rooms, home offices, gyms and custom built-ins.",
};

export default function BasementPage() {
  return (
    <ServicePage
      slug="basement"
      subject="basement"
      eyebrow="Basement renovations"
      title="Transform your basement into a functional living space."
      intro={[
        "Build With Dream specializes in turning underused basements into comfortable, functional spaces that add value to your home.",
        "Whether you're creating a family room, home office or entertainment area, we manage the entire process from design to finishing, so the experience stays smooth and stress-free.",
      ]}
      heroImage="/web/basement-5.jpg"
      heroAlt="A finished basement with a media wall and fireplace"
      highlights={["Family rooms and entertainment spaces", "Home offices and gyms", "Custom storage and built-ins"]}
      gallery={[
        { src: "/web/basement-3.jpg", alt: "Basement family room with a sectional" },
        { src: "/web/basement-6.jpg", alt: "Basement home gym" },
        { src: "/web/basement-2.jpg", alt: "Basement dining area by the stairs" },
        { src: "/web/basement-4.jpg", alt: "Basement games room" },
      ]}
      quoteType="Basement"
      portfolioHref="/portfolio?category=Basements"
      extra={{
        title: "Designed for comfort, built for everyday living.",
        text: "We design basements that feel like a natural extension of your home. From layout planning to finishes and lighting, every detail is carefully considered to make the most of comfort, usability and long-term value.",
        image: "/web/basement-1.jpg",
        imageAlt: "A bright finished basement lounge",
      }}
    />
  );
}
