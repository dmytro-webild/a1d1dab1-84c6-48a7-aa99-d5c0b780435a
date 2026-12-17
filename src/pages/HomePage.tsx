import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import ProductsSection from "@/components/sections/products/ProductsSection";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import DivisionsTwoPaths from "@/components/sections/divisions/DivisionsTwoPaths";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import ModelErrorBoundary from "@/components/kit/ModelErrorBoundary";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";
import type { Wordmark } from "@/components/kit/WordmarkMarquee";

const BASE_URL = "https://bestplumb.in/wp-content/uploads/";

const brandWordmarks: Wordmark[] = [
  { name: "Sudhakar", logoSrc: `${BASE_URL}2026/07/sudhakar.png`, note: "Authorised Stockist", style: "pill" },
  { name: "Astral", logoSrc: `${BASE_URL}2026/07/Astral-Pipes-Logo-PNG-SVG-Vector-1.png`, style: "pill" },
  { name: "Supreme", style: "pill" },
  { name: "Goldmedal", logoSrc: `${BASE_URL}2026/07/golmedal-1.png`, style: "pill" },
  { name: "Legrand", logoSrc: `${BASE_URL}2026/07/Legrand-logo.jpg`, style: "pill" },
  { name: "Norisys", logoSrc: `${BASE_URL}2026/12/norisys-logo.png`, style: "pill" },
  { name: "Marley", logoSrc: `${BASE_URL}2026/12/marley-logo.png`, style: "pill" },
  { name: "Polycab", style: "pill" },
  { name: "Hindware", style: "pill" },
  { name: "Jaguar", style: "pill" },
  { name: "Parryware", logoSrc: `${BASE_URL}2026/12/parryware-logo.png`, style: "pill" },
  { name: "Johnson", style: "pill" },
  { name: "Sintex", style: "pill" },
  { name: "Aquatech", logoSrc: `${BASE_URL}2026/07/aqua.png`, style: "pill" },
  { name: "Waterflo", logoSrc: `${BASE_URL}2026/07/waterflo.jpeg`, style: "pill" },
  { name: "Raksha", logoSrc: `${BASE_URL}2026/07/raksha-1.png`, style: "pill" },
  { name: "Thermodrain", logoSrc: `${BASE_URL}2026/07/thermo.png`, style: "pill" },
  { name: "Avonplast", logoSrc: `${BASE_URL}2026/07/avon.png`, style: "pill" },
  { name: "Fibrocast", style: "pill" },
];

export default function HomePage() {
  return (
    <>
      {/* Dark 3D Animated Pipe Particle Stage */}
      <ModelErrorBoundary fallback={<div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[color-mix(in_oklab,var(--deep,#052424),black_72%)]" />}>
        <ParticleYardStage
          introDelay={2.1}
          variant="pipes"
        />
      </ModelErrorBoundary>

      <LoaderNotchSplit
        brand="Murthy Industries"
      />

      {/* Hero Section */}
      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Est. 1994 | Plumbing & Electrical"
          title="Industrial Pipe Systems & Electrical Solutions"
          description="Murthy Industries: manufacturers and stockists of plumbing and sanitary products since 1994. Authorised stockist of Sudhakar Pipes and Fittings. Sister firm Murthy Sales Corporation for electrical solutions."
          primaryButton={{
            text: "Explore Products",
            href: "#products"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      {/* Two Business Paths / Divisions */}
      <div id="divisions" data-webild-section="DivisionsTwoPaths" data-webild-section-id="DivisionsTwoPaths-1" data-section="divisions">
        <DivisionsTwoPaths />
      </div>

      {/* Products Section */}
      <div id="products" data-webild-section="ProductsSection" data-webild-section-id="ProductsSection-1" data-section="products">
        <ProductsSection />
      </div>

      {/* Feature Section: In-House Pipe Centralizers */}
      <div id="centralizers" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="centralizers">
        <GalleryParticleYard
          label="In-House Manufacturing"
          title="Pipe Centralizers & Custom Job Works"
          description="In-house manufactured pipe centralizers, engineered in custom sizes for borewell, casing, and utility installations."
          items={[
            {
              label: "Manufacturing",
              title: "In-House Pipe Centralizers",
              description: "Pipe centralizers manufactured in-house for casing pipe alignment and stability."
            },
            {
              label: "Custom Sizing",
              title: "Custom Sizes & Diameters",
              description: "Customized diameter PVC pipes crafted to fit specific casing and utility well requirements."
            },
            {
              label: "Utility Applications",
              title: "Borewell & Casing Use",
              description: "Specialised centralizing solutions built for heavy-duty borewells, casing pipes, and utility applications."
            },
            {
              label: "Specialised Works",
              title: "Perforation, Slotting & Chamfering",
              description: "Precision perforation and slotting job works along with PVC chamfer strips."
            }
          ]}
        />
      </div>

      {/* Moving Brand Row */}
      <div id="brands" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="brands">
        <AboutCentredStatementLogos
          label="Brands We Deal With"
          title="Trusted Brand Inventory"
          description="Authorised stockist of Sudhakar Pipes and Fittings, dealing in genuine plumbing, sanitary, and electrical brands."
          wordmarks={brandWordmarks}
        />
      </div>

      {/* Contact Section */}
      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Direct Sales & Quotes"
          title="Contact K. Surya"
          description="Get prompt quotes for Plumbing materials (Murthy Industries) and Electrical requirements (Murthy Sales Corporation)."
          itemsTitle="Contact & Address Details"
          items={[
            "Contact Person: K. Surya",
            "Phones: +91 95331 13030, +91 93931 02792",
            "Plumbing Email: murthyindustries.murthy@gmail.com",
            "Electrical Email: murthysalescorp@gmail.com",
            "Address: Plot No. F-6, D-Block, Autonagar APIE, near Old Gajuwaka, Visakhapatnam 530012"
          ]}
          note="Call +91 95331 13030 or +91 93931 02792"
          topics={[
            "Plumbing materials",
            "Electrical"
          ]}
          submitText="Submit Requirement"
          labels={{
            name: "Full Name",
            role: "Role / Business Name",
            phone: "Phone Number",
            email: "Email Address",
            company: "Company / Site Address",
            topic: "Enquiry Type"
          }}
          placeholders={{
            name: "Your Name",
            role: "e.g. Contractor / Builder",
            phone: "+91 95331 13030",
            email: "murthyindustries.murthy@gmail.com",
            company: "Company or Project Name",
            topic: "Select Plumbing materials or Electrical"
          }}
          successText="Thank you for your inquiry. K. Surya and our team will get back to you shortly."
          sendingText="Sending..."
          errorText="Unable to send directly. Please email murthyindustries.murthy@gmail.com or murthysalescorp@gmail.com."
        />
      </div>
    </>
  );
}
