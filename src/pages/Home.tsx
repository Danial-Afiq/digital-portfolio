import { Hero } from "../components/sections/Hero";
import { FeaturedWork } from "../components/sections/FeaturedWork";
import { Experience } from "../components/sections/Experience";
import { ContactSection } from "../components/sections/ContactSection";

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Experience />
      <ContactSection />
    </>
  );
}
