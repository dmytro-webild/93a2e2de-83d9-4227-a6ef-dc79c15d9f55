import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Sparkles, MapPin, Award } from "lucide-react";

interface AboutPractitionerProps {
  tag?: string;
  headline?: string;
  bio?: string[];
  locationNote?: string;
  authorName?: string;
  authorRole?: string;
  imageSrc?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

const AboutPractitioner = ({
  tag = "About Belle Âme",
  headline = "Natural, refined, and confident enhancements.",
  bio = [
    "Where medicine meets artistry — as a licensed LVN Nurse Injector, my passion is helping you feel beautiful, confident, and empowered in your own skin. Belle Âme is a luxury concierge aesthetic experience delivered with precision, care, and integrity.",
    "Booking is through MySpaLive for concierge aesthetic services, skincare, and wellness support.",
  ],
  locationNote = "Austin, TX and surrounding areas. Mobile concierge service available by appointment.",
  authorName = "Ana Rodriguez, LVN",
  authorRole = "Founder & Nurse Injector",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3McmJote7dHrIkuIedSTOAYPhrK/uploaded-1796162702733-zjjsyg3s.png",
  primaryButton = { text: "Book an Appointment", href: "#contact" },
  secondaryButton = { text: "512-638-5644", href: "tel:5126385644" },
  textAnimation = "fade-blur",
}: AboutPractitionerProps) => {
  return (
    <section aria-label="About section" className="py-20">
      <div className="mx-auto w-content-width flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Portrait Column */}
          <ScrollReveal variant="slide-up" className="lg:col-span-5">
            <div className="relative aspect-4/5 rounded overflow-hidden card group shadow-lg">
              <ImageOrVideo imageSrc={imageSrc} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 px-3 py-1.5 text-xs font-medium card rounded backdrop-blur-md flex items-center gap-1.5">
                <Award className="size-3.5 text-accent" />
                <span>Sole Practitioner</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 p-5 card backdrop-blur-md rounded flex flex-col gap-1 border border-border/50">
                <span className="text-xl md:text-2xl font-serif font-semibold text-foreground">{authorName}</span>
                <span className="text-sm text-accent font-medium tracking-wide">{authorRole}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="px-3 py-1 text-sm card rounded w-fit flex items-center gap-2">
                <Sparkles className="size-3.5 text-accent" />
                <p>{tag}</p>
              </div>

              <TextAnimation
                text={headline}
                variant={textAnimation}
                gradientText={true}
                tag="h2"
                className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal leading-[1.15] text-balance"
              />
            </div>

            <div className="flex flex-col gap-4 text-base sm:text-lg leading-relaxed text-foreground/90">
              {bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="p-4 rounded card bg-foreground/[0.02] border border-border flex items-center gap-3">
              <MapPin className="size-5 text-accent shrink-0" />
              <p className="text-sm sm:text-base font-medium">{locationNote}</p>
            </div>

            {(primaryButton || secondaryButton) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {primaryButton && <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />}
                {secondaryButton && (
                  <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary" animationDelay={0.1} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPractitioner;
