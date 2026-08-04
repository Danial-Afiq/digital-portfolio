import { Container } from "../layout/PageShell";
import { ContactCard } from "../contact/ContactCard";
import { SectionHeading } from "../ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Contact" title="Get in touch">
          I’m currently looking for software and security engineering internships.
        </SectionHeading>
        <ContactCard />
      </Container>
    </section>
  );
}
