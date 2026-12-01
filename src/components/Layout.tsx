import { Outlet } from 'react-router-dom';
import NavbarCentered from '@/components/ui/NavbarCentered';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796165361295-59g81afv.png";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarCentered
                logo="Belle Âme Beauty Med Spa"
                logoImageSrc={LOGO_URL}
                navItems={[
                  { name: "Services", href: "#services" },
                  { name: "Results", href: "#results" },
                  { name: "Reviews", href: "#testimonials" },
                  { name: "Instagram", href: "#instagram" },
                  { name: "About", href: "#about" },
                  { name: "Contact", href: "#contact" },
                ]}
                ctaButton={{ text: "Book Now", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleCard
                brand="Belle Âme Beauty Med Spa"
                logoImageSrc={LOGO_URL}
                tagline="You deserve to feel like you."
                subline="Licensed LVN nurse injector | By appointment only | Mobile concierge service"
                disclaimer="Wellness services require appropriate screening and medical eligibility. Results vary."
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
                      { label: "About Us", href: "#about" },
                      { label: "Testimonials", href: "#testimonials" },
                      { label: "FAQ", href: "#faq" },
                    ],
                  },
                  {
                    title: "Contact",
                    items: [
                      { label: "512-638-5644", href: "tel:5126385644" },
                      { label: "belleame.1231@gmail.com", href: "mailto:belleame.1231@gmail.com" },
                      { label: "@belle.ame_444", href: "https://www.instagram.com/belle.ame_444/" },
                      { label: "Austin, TX & Surrounding Areas" },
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
