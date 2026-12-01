import { ShieldCheck, Clock, Award, Heart, BadgeCheck } from "lucide-react";
import { ReactLenis } from "lenis/react";
import NavbarCentered from "@/components/ui/NavbarCentered";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayMarquee from "@/components/sections/hero/HeroOverlayMarquee";
import ServicesPricingCards from "@/components/sections/pricing/ServicesPricingCards";
import FeaturesResultsComparison from "@/components/sections/features/FeaturesResultsComparison";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import AboutPractitioner from "@/components/sections/about/AboutPractitioner";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";
import "./theme.css";

const LOGO_URL = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796165361295-59g81afv.png";

export default function MedSpaTemplate() {
  return (
    <ReactLenis root>
      <StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
        <SiteBackgroundSlot />

        <NavbarCentered
          logo="Belle Âme Beauty Med Spa"
          logoImageSrc={LOGO_URL}
          navItems={[
            { name: "Services", href: "#services" },
            { name: "Results", href: "#results" },
            { name: "About", href: "#about" },
            { name: "Contact", href: "#contact" },
          ]}
          ctaButton={{ text: "Book Now", href: "#contact" }}
        />

        <div id="hero" data-section="hero">
          <HeroOverlayMarquee
            textAnimation="fade-blur"
            tag="Luxury Concierge Aesthetics · Austin, TX"
            title="Confidence is your best Accessory."
            description="Luxury concierge aesthetics in Austin, TX. Natural, refined, and confident enhancements by Ana Rodriguez, LVN."
            primaryButton={{ text: "Book on MySpaLive", href: "#contact" }}
            secondaryButton={{ text: "512-638-5644", href: "tel:5126385644" }}
            imageSrc="https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796163260505-0sn2z7q8.png"
            avatarsSrc={[
              "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796162702733-zjjsyg3s.png",
            ]}
            avatarsLabel="Trusted Aesthetic Concierge in Austin, TX"
            items={[
              { text: "Licensed LVN Nurse Injector", icon: ShieldCheck },
              { text: "Mobile Concierge Service", icon: Clock },
              { text: "Austin, TX & Surrounding Areas", icon: Award },
              { text: "Natural & Refined Enhancements", icon: Heart },
              { text: "Booking via MySpaLive", icon: BadgeCheck },
            ]}
          />
        </div>

        <div id="services" data-section="services">
          <ServicesPricingCards textAnimation="fade-blur" />
        </div>

        <div id="results" data-section="results">
          <FeaturesResultsComparison
            textAnimation="fade-blur"
            tag="Before & After"
            title="Real Results"
            description="See the transformations our clients experience with our neurotoxin and filler treatments."
            items={[
              {
                treatment: "Juvederm Lip Enhancement",
                detail: "1 session · Natural Volume & Definition",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796166918361-n7adhmqs.jpg",
              },
              {
                treatment: "Lip Filler Transformation",
                detail: "1 session · Balanced Symmetry",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796166918362-0vls9gpr.jpg",
              },
              {
                treatment: "Xeomin Forehead Smoothing",
                detail: "1 session · 2 weeks post-treatment",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796166918362-49h12zvr.jpg",
              },
              {
                treatment: "Xeomin Glabella & Brow Lift",
                detail: "1 session · 1 week post-treatment",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796166918363-gk83057h.jpg",
              },
              {
                treatment: "Xeomin Brow Lift",
                detail: "1 session · 2 weeks",
                beforeSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/before-1.webp",
                afterSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/after-1.webp",
              },
              {
                treatment: "Juvederm Lip Filler",
                detail: "1 session · Immediate",
                beforeSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/before-2.webp",
                afterSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/after-2.webp",
              },
              {
                treatment: "Mentalis & DAO Contour",
                detail: "1 session · 2 weeks",
                beforeSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/before-3.webp",
                afterSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/after-3.webp",
              },
              {
                treatment: "Xeomin Lip Flip",
                detail: "1 session · 1 week",
                beforeSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/before-4.webp",
                afterSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/after-4.webp",
              },
              {
                treatment: "Juvederm Nasolabial Folds",
                detail: "1 session · Immediate",
                beforeSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/before-5.webp",
                afterSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/results/after-5.webp",
              },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialTrustCard
            textAnimation="fade-blur"
            quote="The results are so natural — my friends just say I look well-rested. The team at Belle Âme Beauty Med Spa made me feel completely comfortable from the first consultation."
            rating={5}
            author="Olivia M., Injectables Client"
            avatars={[
              { name: "Olivia M.", imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-1.webp" },
              { name: "Rachel S.", imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-2.webp" },
              { name: "Danielle K.", imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-3.webp" },
              { name: "Emily T.", imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796162702733-zjjsyg3s.png" },
              { name: "Sophia L.", imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-doctor-2.webp" },
            ]}
          />
        </div>

        <div id="about" data-section="about">
          <AboutPractitioner textAnimation="fade-blur" />
        </div>

        <div id="faq" data-section="faq">
          <FaqSimple
            textAnimation="fade-blur"
            tag="FAQ"
            title="Frequently Asked Questions"
            description="Everything you need to know before your first visit."
            items={[
              {
                question: "Is Xeomin safe?",
                answer: "Yes. Xeomin is an FDA-approved neurotoxin for cosmetic smoothing. Our board-certified injectors use precise techniques to ensure safe, natural-looking results with minimal downtime.",
              },
              {
                question: "How long do Juvederm filler results last?",
                answer: "Juvederm Ultra filler results typically last 6 to 12 months depending on the treatment area (such as lips or nasolabial folds) and individual metabolism.",
              },
              {
                question: "What should I expect during my first visit?",
                answer: "Your first visit includes a complimentary consultation where we discuss your aesthetic goals, evaluate treatment areas, and design a personalized neurotoxin or filler plan.",
              },
              {
                question: "Is there downtime after treatments?",
                answer: "Most neurotoxin and filler treatments have minimal to no downtime. Slight redness or mild swelling at injection sites usually resolves within 24 to 48 hours.",
              },
              {
                question: "Do you offer financing options?",
                answer: "Yes, we partner with CareCredit and Cherry to offer flexible payment options. We also offer package pricing for multi-area treatments.",
              },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplitForm
            textAnimation="fade-blur"
            tag="Contact"
            title="Book Your Consultation"
            description="Tell us about your goals and we'll create a personalized treatment plan."
            inputs={[
              { name: "name", type: "text", placeholder: "Full Name", required: true },
              { name: "email", type: "email", placeholder: "Email Address", required: true },
              { name: "phone", type: "tel", placeholder: "Phone Number" },
            ]}
            textarea={{ name: "message", placeholder: "Tell us about your goals...", rows: 4, required: true }}
            buttonText="Request Appointment"
            imageSrc="https://storage.googleapis.com/webild/default/templates/med-spa/services/service1.webp"
          />
        </div>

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
                { label: "@Belle.ame_444", href: "https://instagram.com/Belle.ame_444" },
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
    </ReactLenis>
  );
}
