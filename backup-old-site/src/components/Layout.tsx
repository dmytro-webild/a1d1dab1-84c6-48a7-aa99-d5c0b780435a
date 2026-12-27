import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";
import FloatingActions from "@/components/FloatingActions";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Murthy Industries"
          navItems={[
            {
              name: "Divisions",
              href: "#divisions"
            },
            {
              name: "Products",
              href: "#products"
            },
            {
              name: "Pipe Centralizers",
              href: "#centralizers"
            },
            {
              name: "Brands",
              href: "#brands"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Request Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call +91 95331 13030",
            href: "tel:+919533113030"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <FloatingActions />
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Murthy Industries"
          note="Manufacturers and stockists of plumbing and sanitary products since 1994, authorised stockist of Sudhakar Pipes and Fittings. Sister firm Murthy Sales Corporation for electrical solutions."
          membership="Proud member of BNI Futurz and Rotary."
          columns={[
            {
              title: "Plumbing Materials",
              links: [
                {
                  text: "PVC, UPVC, CPVC & SWR",
                  href: "#products"
                },
                {
                  text: "HDPE & PPR Pipes",
                  href: "#products"
                },
                {
                  text: "Pipe Centralizers",
                  href: "#centralizers"
                },
                {
                  text: "murthyindustries.murthy@gmail.com",
                  href: "mailto:murthyindustries.murthy@gmail.com"
                }
              ]
            },
            {
              title: "Electrical Solutions",
              links: [
                {
                  text: "Murthy Sales Corporation",
                  href: "#divisions"
                },
                {
                  text: "Wires, Cables & Conduits",
                  href: "#products"
                },
                {
                  text: "Switches & Modular Fittings",
                  href: "#products"
                },
                {
                  text: "murthysalescorp@gmail.com",
                  href: "mailto:murthysalescorp@gmail.com"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "+91 95331 13030",
              href: "tel:+919533113030"
            },
            {
              text: "+91 93931 02792",
              href: "tel:+919393102792"
            },
            {
              text: "WhatsApp",
              href: "https://wa.me/919533113030"
            }
          ]}
          copyright="© 2026 Murthy Industries & Murthy Sales Corporation. All rights reserved."
          legal="Plot No. F-6, D-Block, Autonagar APIE, near Old Gajuwaka, Visakhapatnam 530012"
        />
      </footer>
    </div>
  );
}
