import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="architecture"
      />

      <LoaderNotchSplit
        brand="Murthy Industries"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Building & Plumbing"
          title="Complete Building & Plumbing Solutions"
          description="Your trusted partner for high-quality pipes, sanitary products, and industrial hardware across Visakhapatnam."
          primaryButton={{
            text: "Explore Products",
            href: "#platform"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Trusted Brands"
          title="Complete Plumbing & Sanitary Products"
          items={[
            {
              name: "Ashirvad Pipes"
            },
            {
              name: "Astral Pipes"
            },
            {
              name: "Supreme Pipes"
            },
            {
              name: "Finolex Pipes"
            },
            {
              name: "Hindware"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Supply Solutions"
          title="Reliable Infrastructure Supply"
          description="Built for durability, performance, and efficiency in every environment."
          items={[
            {
              label: "Availability",
              title: "Ready Stock Supply",
              description: "Immediate availability of essential plumbing fittings and building materials for your urgent construction projects.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZhoHjinhQDD8ta3euPcqMWJnO/uploaded-1797461219813-9rwfbwca.png",
              imageAlt: "Ready Stock Supply",
              cta: {
                text: "Request Quote",
                href: "#contact"
              }
            },
            {
              label: "Catalog",
              title: "Wide Product Range",
              description: "Comprehensive inventory of heavy-duty pipes, brass fittings, valves, and commercial sanitary systems.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZhoHjinhQDD8ta3euPcqMWJnO/uploaded-1797461221422-c63h6a1q.png",
              imageAlt: "Wide Product Range",
              cta: {
                text: "View Range",
                href: "#contact"
              }
            },
            {
              label: "Value",
              title: "Competitive Pricing",
              description: "Direct manufacturer supply and stockist rates delivering maximum cost efficiency without sacrificing quality.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZhoHjinhQDD8ta3euPcqMWJnO/uploaded-1797461220232-5rshz04w.png",
              imageAlt: "Competitive Pricing",
              cta: {
                text: "Get Wholesale Rates",
                href: "#contact"
              }
            },
            {
              label: "Assistance",
              title: "Expert Support",
              description: "Technical guidance and tailored material recommendations from experienced building solution specialists.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NZhoHjinhQDD8ta3euPcqMWJnO/uploaded-1797461218483-33by06sa.webp",
              imageAlt: "Expert Support",
              cta: {
                text: "Talk to Specialist",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Performance & Scale"
          title="Why Choose Murthy Industries"
          description="Our commitment to industrial quality, extensive plumbing inventory, and reliable building supplies translates into real-world value for Visakhapatnam projects."
          items={[
            {
              value: 15,
              suffix: "+",
              label: "Years of Excellence"
            },
            {
              value: 5000,
              suffix: "+",
              label: "Products Supplied"
            },
            {
              value: 100,
              suffix: "%",
              label: "Quality Assured"
            },
            {
              value: 100,
              suffix: "%",
              label: "Ready Stock Availability"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Client Feedback"
          quote="Excellent range of stock. My projects never stall because Murthy Industries has everything."
          name="Ravi K."
          role="Site Contractor"
          company="Apex Infrastructure"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3NZhoHjinhQDD8ta3euPcqMWJnO/uploaded-1797461220015-sg8dwspp.png"
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Connect"
          title="Request a Quote for Building Materials"
          description="Get expert guidance and wholesale estimates for your plumbing and building projects."
          itemsTitle="What Happens Next"
          items={[
            "We review your requirements promptly",
            "Our team prepares a detailed quote",
            "Prompt site delivery across Visakhapatnam"
          ]}
          note="Call +91 95331 13030 directly"
          topics={[
            "Plumbing Systems",
            "Sanitary Ware Orders",
            "Building Materials",
            "Wholesale Inquiry"
          ]}
          submitText="Submit Inquiry"
          labels={{
            name: "Full Name",
            role: "Role or Designation",
            phone: "Phone Number",
            email: "Email Address",
            company: "Company or Project Name",
            topic: "Inquiry Type"
          }}
          placeholders={{
            name: "e.g. Natalie Graham",
            role: "e.g. Project Manager",
            phone: "+91 95331 13030",
            email: "murthysalescorp@gmail.com",
            company: "e.g. Murthy Infrastructure",
            topic: "Select requirement"
          }}
          successText="Thank you for reaching out. Our team will contact you shortly."
          sendingText="Sending..."
          errorText="Unable to send. Please email murthysalescorp@gmail.com directly."
        />
      </div>
    </>
  );
}
