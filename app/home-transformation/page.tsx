import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Full-home renovations",
  description: "Full-home renovations across Durham Region with modern upgrades, smart layouts and quality finishes.",
};

export default function HomeTransformationPage() {
  return (
    <ServicePage
      slug="home"
      subject="home"
      eyebrow="Full-home renovations"
      title="Let's take the stress out of your home renovation."
      intro={[
        "Build With Dream specializes in transforming homes across Durham Region with modern upgrades, smart layouts and quality finishes.",
        "Whether you're refreshing a single room or completing a whole-home renovation, we manage the entire process, from design to completion, so it stays stress-free.",
      ]}
      heroImage="/web/stone.jpg"
      heroAlt="A renovated living room with a fireplace and wide-plank floors"
      highlights={["Living and family rooms", "Kitchens and dining spaces", "Full-home modernizations"]}
      gallery={[
        { src: "/web/living-2.jpg", alt: "Open dining area with large windows" },
        { src: "/web/living-3.jpg", alt: "Renovated bedroom with arched windows" },
        { src: "/web/living-4.jpg", alt: "Laundry room with dark cabinets" },
        { src: "/web/living-1.jpg", alt: "Renovated upstairs hallway" },
      ]}
      quoteType="Full home"
      portfolioHref="/portfolio?category=Home%20Transformations"
    />
  );
}
