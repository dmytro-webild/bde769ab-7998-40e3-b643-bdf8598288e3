import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Sparkles } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="Flores Cleaning Company"
          logoIcon={Sparkles}
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Request Quote",
              href: "#contact"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Book Cleaning",
              href: "#about"
            }
          ]}
          primaryButton={{
            text: "Book a Cleaning",
            href: "#about"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="Flores Cleaning Company"
          brandIcon={Sparkles}
          description="Family-owned house cleaning in Lago Vista, Leander, and nearby communities."
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Standard House Cleaning",
                  href: "#services"
                },
                {
                  label: "Deep Cleaning",
                  href: "#services"
                },
                {
                  label: "Move-In & Move-Out",
                  href: "#services"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Book a Cleaning",
                  href: "#about"
                },
                {
                  label: "Request a Quote",
                  href: "#contact"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "(512) 507-6252",
                  href: "tel:2942-5436493"
                },
                {
                  label: "hello@florescleaningtx.com",
                  href: "mailto:hello@florescleaningtx.com"
                },
                {
                  label: "Lago Vista, TX 78645",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Flores Cleaning Company. All rights reserved."
        />
      </footer>
    </div>
  );
}
