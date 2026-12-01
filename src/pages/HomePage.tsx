import { ShieldCheck, Clock, Award, Heart, BadgeCheck } from "lucide-react";
import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayMarquee from "@/components/sections/hero/HeroOverlayMarquee";
import ServicesPricingCards from "@/components/sections/pricing/ServicesPricingCards";
import FeaturesResultsComparison from "@/components/sections/features/FeaturesResultsComparison";
import TestimonialRatingCards from "@/components/sections/testimonial/TestimonialRatingCards";
import AboutPractitioner from "@/components/sections/about/AboutPractitioner";
import InstagramGallery from "@/components/sections/social-proof/InstagramGallery";
import FaqSimple from "@/components/sections/faq/FaqSimple";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

export default function HomePage() {
  return (
<StyleProvider siteBackground="aurora" heroBackground="none" buttonVariant="arrow">
        <SiteBackgroundSlot />

        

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
          <TestimonialRatingCards
            textAnimation="fade-blur"
            tag="5.0 ★★★★★ Rating on Google"
            title="5-Star Client Reviews"
            description="Read verified 5-star Google reviews from clients who trust Ana Rodriguez, LVN for natural, refined aesthetic enhancements in Austin, TX."
            testimonials={[
              {
                name: "Nicole",
                role: "Google Review",
                quote: "“From the moment I arrived, she was incredibly professional, welcoming, and made me feel so comfortable.”",
                rating: 5,
                imageSrc: "https://img.b2bpic.net/free-photo/portrait-beauty-asian-women-attractive-girl-fashion-posing-with-smiling-face-wearing-white-dress-white-background-cosmetic-healthy-media_640221-352.jpg",
              },
              {
                name: "Diana Concepcion",
                role: "Google Review",
                quote: "“Everything looks so natural, refreshed, and beautifully balanced — exactly what I wanted!”",
                rating: 5,
                imageSrc: "https://img.b2bpic.net/free-photo/headshot-attractive-adult-blond-woman-with-tattoo-leaning-face-palms-smiling-lovely-making-romantic-gazes-camera-feeling-soft-silk-skin-applying-cosmetics-mask-skincare-products_176420-50663.jpg",
              },
              {
                name: "Gia Rizzo",
                role: "Google Review",
                quote: "“She is incredibly professional, knowledgeable, gentle, and truly takes the time to listen to what you want.”",
                rating: 5,
                imageSrc: "https://img.b2bpic.net/free-photo/pretty-young-smiling-woman-indoor_624325-3167.jpg",
              },
              {
                name: "Xiomara",
                role: "Google Review",
                quote: "“Great expereince getting Botox with Ana. She is the best and explains everything throughly!”",
                rating: 5,
                imageSrc: "https://img.b2bpic.net/free-photo/natural-happy-woman-relaxing-home_329181-1332.jpg",
              },
              {
                name: "Ngoc Ngo",
                role: "Google Review",
                quote: "“Ana was phenomenal! Highly recommend!”",
                rating: 5,
                imageSrc: "https://img.b2bpic.net/free-photo/outdoor-summer-portrait-seductive-brunette-woman-with-wavy-hairs-pink-dress-posing-tropical_273443-659.jpg",
              },
            ]}
          />
        </div>

        <div id="instagram" data-section="instagram">
          <InstagramGallery
            tag="@belle.ame_444"
            title="Follow Us on Instagram"
            description="Explore client transformations, treatment previews, and luxury aesthetic care with Ana Rodriguez, LVN."
            instagramUrl="https://www.instagram.com/belle.ame_444/"
            handle="@belle.ame_444"
            textAnimation="fade-blur"
            posts={[
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796167245994-zvyct62x.jpg",
                alt: "Belle Âme Beauty Med Spa aesthetic injection procedure in Austin, TX",
                caption: "Natural, refined neurotoxin & filler treatments",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796167245995-8w71j2ie.jpg",
                alt: "Belle Âme Med Spa lip enhancement transformation",
                caption: "Juvederm lip definition & balance",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796167245996-uuxfap4m.jpg",
                alt: "Belle Âme Med Spa nurse injector consultation",
                caption: "Mobile concierge aesthetic services in Austin, TX",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796167245997-basfk1ox.jpg",
                alt: "Belle Âme Med Spa cosmetic result preview",
                caption: "Xeomin smoothing & subtle enhancements",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796167245998-7i85jo5p.jpg",
                alt: "Belle Âme Med Spa luxury aesthetic care post",
                caption: "Follow @belle.ame_444 for updates & bookings",
              },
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
                answer: "Yes. Xeomin is an FDA-approved neurotoxin for cosmetic smoothing. Our licensed nurse injector uses precise techniques to ensure safe, natural-looking results with minimal downtime.",
              },
              {
                question: "How long do Juvederm filler results last?",
                answer: "Juvederm Ultra filler results typically last 6 to 12 months depending on the treatment area (such as lips or nasolabial folds) and individual metabolism.",
              },
              {
                question: "What should I expect during my first visit?",
                answer: "Your first visit includes a complimentary consultation with Ana Rodriguez, LVN, where we discuss your aesthetic goals, evaluate treatment areas, and design a personalized neurotoxin or filler plan.",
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
            tag="Contact & Booking"
            title="Book Your Consultation"
            description="Booking is through MySpaLive for concierge aesthetic services, skincare, and wellness support."
            inputs={[
              { name: "name", type: "text", placeholder: "Full Name", required: true },
              { name: "email", type: "email", placeholder: "Email Address", required: true },
              { name: "phone", type: "tel", placeholder: "Phone Number" },
            ]}
            textarea={{ name: "message", placeholder: "Tell us about your goals...", rows: 4, required: true }}
            buttonText="Request Appointment"
            imageSrc="https://storage.googleapis.com/webild/default/templates/med-spa/services/service1.webp?_wi=2"
          />
        </div>

        
      </StyleProvider>
  );
}
