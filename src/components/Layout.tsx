import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
                logo="Belle Âme Beauty Med Spa"
                navItems={[
                  { name: "Services", href: "#services" },
                  { name: "Results", href: "#results" },
                  { name: "Team", href: "#team" },
                  { name: "Contact", href: "#contact" },
                ]}
                ctaButton={{ text: "Book Now", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleCard
                brand="Belle Âme Beauty Med Spa"
                columns={[
                  {
                    title: "Treatments",
                    items: [
                      { label: "Neurotoxins (Xeomin)", href: "#services" },
                      { label: "Lip Flip & Brow Lift", href: "#services" },
                      { label: "Mentalis & DAO", href: "#services" },
                      { label: "Dermal Fillers (Juvederm)", href: "#services" },
                    ],
                  },
                  {
                    title: "Company",
                    items: [
                      { label: "About Us", href: "#" },
                      { label: "Testimonials", href: "#testimonials" },
                      { label: "FAQ", href: "#faq" },
                      { label: "Careers", href: "#" },
                    ],
                  },
                  {
                    title: "Contact",
                    items: [
                      { label: "(555) 320-8800", href: "tel:5553208800" },
                      { label: "hello@belleamebeautymedspa.com", href: "mailto:hello@belleamebeautymedspa.com" },
                      { label: "Beverly Hills, CA" },
                    ],
                  },
                ]}
                copyright="© 2026 Belle Âme Beauty Med Spa"
                links={[
                  { label: "Privacy", href: "#" },
                  { label: "Terms", href: "#" },
                ]}
              />
    </StyleProvider>
  );
}
