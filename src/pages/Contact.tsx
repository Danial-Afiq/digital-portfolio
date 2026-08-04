import { Container } from "../components/layout/PageShell";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ContactCard } from "../components/contact/ContactCard";

export function Contact() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Contact" title="Get in touch">
          I’m currently looking for software and security engineering internships.
        </SectionHeading>

        <ContactCard />
      </Container>
    </div>
  );
}
