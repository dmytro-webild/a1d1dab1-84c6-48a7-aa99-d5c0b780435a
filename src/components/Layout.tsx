import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Murthy Industries"
          navItems={[
            {
              name: "Solutions",
              href: "#platform"
            },
            {
              name: "Products",
              href: "#about"
            },
            {
              name: "Why Us",
              href: "#work"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Get Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call Sales",
            href: "tel:+919533113030"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Murthy Industries"
          note="Leading manufacturer and stockist of premium building materials, plumbing systems, and sanitary ware in Visakhapatnam."
          columns={[
            {
              title: "Products & Solutions",
              links: [
                {
                  text: "Pipes & Fittings",
                  href: "#about"
                },
                {
                  text: "Sanitary Ware",
                  href: "#about"
                },
                {
                  text: "Industrial Supply",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Why Choose Us",
                  href: "#work"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Phone",
              href: "tel:+919533113030"
            },
            {
              text: "Email",
              href: "mailto:murthysalescorp@gmail.com"
            }
          ]}
          copyright="© 2026 Murthy Industries. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
