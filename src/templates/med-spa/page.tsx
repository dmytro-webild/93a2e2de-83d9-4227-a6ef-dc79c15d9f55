import { ShieldCheck, Clock, Award, Heart, BadgeCheck } from "lucide-react";
import { ReactLenis } from "lenis/react";
import NavbarCentered from "@/components/ui/NavbarCentered";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayMarquee from "@/components/sections/hero/HeroOverlayMarquee";
import ServicesPricingCards from "@/components/sections/pricing/ServicesPricingCards";
import FeaturesResultsComparison from "@/components/sections/features/FeaturesResultsComparison";
import TestimonialTrustCard from "@/components/sections/testimonial/TestimonialTrustCard";
import TeamOverlayCardsGrid from "@/components/sections/team/TeamOverlayCardsGrid";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterSimpleCard from "@/components/sections/footer/FooterSimpleCard";
import "./theme.css";

export default function MedSpaTemplate() {
  return (
    <ReactLenis root>
      <StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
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

        <div id="hero" data-section="hero">
          <HeroOverlayMarquee
            textAnimation="fade-blur"
            tag="Aesthetic Medicine"
            title="Where Science Meets Beauty"
            description="Advanced aesthetic treatments in a serene, luxurious setting. Our board-certified specialists deliver natural-looking results tailored to you."
            primaryButton={{ text: "Book an Appointment", href: "#contact" }}
            secondaryButton={{ text: "(555) 320-8800", href: "tel:5553208800" }}
            imageSrc="https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796163260505-0sn2z7q8.png"
            avatarsSrc={[
              "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796162702733-zjjsyg3s.png",
              "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-1.webp",
              "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-doctor-2.webp",
            ]}
            avatarsLabel="Trusted by 2,000+ clients"
            items={[
              { text: "Board-Certified Specialists", icon: ShieldCheck },
              { text: "Same-Day Appointments", icon: Clock },
              { text: "10+ Years Experience", icon: Award },
              { text: "Natural-Looking Results", icon: Heart },
              { text: "FDA-Approved Treatments", icon: BadgeCheck },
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

        <div id="team" data-section="team">
          <TeamOverlayCardsGrid
            textAnimation="fade-blur"
            tag="Our Team"
            title="Meet the Experts"
            description="Board-certified professionals dedicated to your care and confidence."
            members={[
              {
                name: "Dr. Elena Vasquez",
                role: "Founder & Medical Director",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796162702733-zjjsyg3s.png",
              },
              {
                name: "Emily Wright",
                role: "Nurse Injector",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-2.webp",
              },
              {
                name: "Maria Lopez",
                role: "Aesthetic Nurse",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-1.webp",
              },
              {
                name: "Dr. Natalie Kim",
                role: "Dermatologist",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-doctor-2.webp",
              },
              {
                name: "Sophie Taylor",
                role: "Patient Coordinator",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-3.webp",
              },
            ]}
          />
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
    </ReactLenis>
  );
}
