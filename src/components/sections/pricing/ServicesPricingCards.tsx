import { Sparkles, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ServicesPricingCards({
  textAnimation = "fade-blur",
}: {
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}) {
  const neurotoxins = [
    { name: "Xeomin", price: "$14.00", unit: "per unit", desc: "14-day results: smoother frown lines, lifted brows & refreshed appearance" },
    { name: "Brow Lift", price: "$120.00", unit: "per treatment", desc: "Subtle arch lift to awaken eyes" },
    { name: "Mentalis", price: "$100.00", unit: "per treatment", desc: "Smooth chin dimpling & tension" },
    { name: "Depressor / DAO", price: "$86.00", unit: "per treatment", desc: "Lift downturned mouth corners" },
    { name: "Lip Flip", price: "$112.00", unit: "per treatment", desc: "Enhance upper lip fullness naturally" },
  ];

  const fillers = [
    { name: "Juvederm Ultra", price: "$614.00", unit: "per ml", desc: "Premium hyaluronic acid dermal filler" },
  ];

  const fillerAreas = ["Lips", "Nasolabial Folds"];

  return (
    <section aria-label="Services and Pricing section" className="py-20 md:py-28">
      <div className="flex flex-col gap-10 md:gap-14 w-content-width mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3.5 py-1 text-sm card rounded w-fit flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span>Services & Pricing</span>
          </div>

          <TextAnimation
            text="Treatments & Pricing"
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium tracking-tight text-balance"
          />

          <TextAnimation
            text="Natural, refined, and confident enhancements tailored to your aesthetic goals."
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="max-w-2xl text-base md:text-lg text-muted-foreground text-balance"
          />

          <div className="mt-2 p-4 rounded card bg-primary/5 border border-primary/20 max-w-2xl text-center text-sm md:text-base text-foreground font-medium">
            Booking is through MySpaLive for concierge aesthetic services, skincare, and wellness support.
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Neurotoxins Card */}
          <ScrollReveal variant="slide-up">
            <div className="card rounded p-6 sm:p-8 flex flex-col justify-between h-full space-y-6 relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Category</span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium mt-0.5">Neurotoxins</h3>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium primary-button rounded text-primary-cta-text">
                    Injectables
                  </span>
                </div>
                <p className="text-sm md:text-base text-muted-foreground">
                  Xeomin – 14-day results: smoother frown lines, lifted brows, and a more refreshed appearance, with the goal of results that still look natural.
                </p>

                <div className="space-y-3 pt-2">
                  {neurotoxins.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-3.5 rounded bg-muted/40 hover:bg-muted/70 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-foreground text-base">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="text-lg font-semibold text-foreground">{item.price}</span>
                        <span className="text-xs text-muted-foreground block">{item.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <Button
                  text="Book Neurotoxin Treatment"
                  href="#contact"
                  variant="primary"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Fillers Card */}
          <ScrollReveal variant="slide-up" delay={0.1}>
            <div className="card rounded p-6 sm:p-8 flex flex-col justify-between h-full space-y-6 relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border/50 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Category</span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium mt-0.5">Fillers</h3>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium primary-button rounded text-primary-cta-text">
                    Dermal Fillers
                  </span>
                </div>
                <p className="text-sm md:text-base text-muted-foreground">
                  Restore volume, sculpt facial features, and smooth deep lines for youthful contouring.
                </p>

                {/* Face Areas Covered */}
                <div className="p-4 rounded card bg-background/50 space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Target Face Areas Covered
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {fillerAreas.map((area) => (
                      <span
                        key={area}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                      >
                        <Check className="size-3" />
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Featured Brand & Pricing */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Featured Products & Pricing
                  </div>
                  {fillers.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between p-4 rounded bg-muted/40 hover:bg-muted/70 transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-foreground text-base">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <span className="text-xl font-bold text-foreground">{item.price}</span>
                        <span className="text-xs text-muted-foreground block">{item.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <Button
                  text="Book Filler Treatment"
                  href="#contact"
                  variant="primary"
                  className="w-full justify-center"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
