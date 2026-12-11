import type { Metadata } from "next";
import ServicePage from "../components/ServicePage";

export const metadata: Metadata = {
  title: "Kitchen renovations",
  description: "Complete kitchen renovations in Durham Region, from design through construction and installation.",
};

export default function KitchenPage() {
  return (
    <ServicePage
      slug="kitchen"
      subject="kitchen"
      eyebrow="Kitchen renovations"
      title="Let's take the stress out of your kitchen renovation."
      intro={[
        "The experts at Build With Dream can help you with complete kitchen renovations in your Durham home.",
        "Renovating a kitchen is one of the most complex home improvement projects to take on yourself. We simplify the process by working with you from design through construction and installation, every step of the way.",
      ]}
      heroImage="/web/kitchen-1.jpg"
      heroAlt="A renovated kitchen with a large island and grey shaker cabinets"
      highlights={["Cabinetry and storage", "Countertops and backsplashes", "Lighting and fixtures"]}
      gallery={[
        { src: "/web/kitchen-4.jpg", alt: "Grey kitchen cabinets with a marble backsplash" },
        { src: "/web/kitchen-2.jpg", alt: "White kitchen with bar stools" },
        { src: "/web/kitchen-5.jpg", alt: "Built-in ovens and a stainless fridge" },
        { src: "/web/kitchen-3.jpg", alt: "Kitchen island with seating" },
      ]}
      quoteType="Kitchen"
      portfolioHref="/portfolio?category=Kitchen"
    />
  );
}
