import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Office renovations",
  description: "Office renovations across Durham Region: reception areas, private offices and boardrooms.",
};

export default function OfficePage() {
  return (
    <ServicePage
      slug="office"
      subject="office"
      eyebrow="Office renovations"
      title="Take the stress out of your office renovation."
      intro={[
        "The team at Build With Dream designs and builds professional office spaces across Durham Region.",
        "Whether you're refreshing a single room or reconfiguring your entire workplace, we manage every stage, from planning and design to construction and finishing touches, so your team can stay focused on work, not the renovation.",
      ]}
      heroImage="/web/niro-hero.jpg"
      heroAlt="An office reception area with a living green wall"
      highlights={["Reception and lobby areas", "Private offices and workstations", "Boardrooms and meeting spaces"]}
      gallery={[]}
      quoteType="Office"
      extra={{
        title: "Spaces that work as hard as your team.",
        text: "From front of house to back of office, we create environments that support productivity, client meetings and day-to-day operations. Our team coordinates trades, timelines and finishes to keep your renovation on schedule and aligned with your brand.",
        image: "/web/niro-law.jpg",
        imageAlt: "An office lounge with a green wall and white sofa",
      }}
    />
  );
}
