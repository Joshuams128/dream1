import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Washroom renovations",
  description: "Complete washroom and bathroom renovations in Durham Region, from design through construction and installation.",
};

export default function BathroomsPage() {
  return (
    <ServicePage
      slug="washroom"
      subject="washroom"
      eyebrow="Washroom renovations"
      title="Let's take the stress out of your washroom renovation."
      intro={[
        "The experts at Build With Dream can help you with complete bathroom renovations in your Durham home.",
        "Renovating your bathroom is one of the most difficult home improvement tasks you can tackle by yourself. We take the hassle out of the process by working with you from design through construction and installation.",
      ]}
      heroImage="/web/washroom.jpg"
      heroAlt="A renovated washroom with a freestanding tub and glass shower"
      highlights={["Tiles and backsplash", "Showers and baths", "Vanities and mirrors"]}
      gallery={[
        { src: "/web/bathroom-2.jpg", alt: "Walk-in shower with black fixtures" },
        { src: "/web/bathroom-6.jpg", alt: "Wood vanity with a round mirror" },
        { src: "/web/bathroom-5.jpg", alt: "Vanity with a grey quartz counter" },
        { src: "/web/bathroom-3.jpg", alt: "Glass shower with a rain head" },
      ]}
      quoteType="Washroom"
      portfolioHref="/portfolio?category=Washroom"
    />
  );
}
