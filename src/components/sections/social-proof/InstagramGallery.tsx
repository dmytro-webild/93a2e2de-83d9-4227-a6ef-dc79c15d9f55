import { Instagram, ExternalLink, Heart } from "lucide-react";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

export interface InstagramPost {
  imageSrc: string;
  alt: string;
  caption?: string;
  likes?: string;
}

interface InstagramGalleryProps {
  tag?: string;
  title?: string;
  description?: string;
  instagramUrl?: string;
  handle?: string;
  posts: InstagramPost[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

export default function InstagramGallery({
  tag = "@belle.ame_444",
  title = "Follow Us on Instagram",
  description = "Stay connected for treatment previews, client transformations, and luxury aesthetic inspiration in Austin, TX.",
  instagramUrl = "https://www.instagram.com/belle.ame_444/",
  handle = "@belle.ame_444",
  posts,
  textAnimation = "fade-blur",
}: InstagramGalleryProps) {
  return (
    <section aria-label="Instagram Gallery" className="py-20">
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-2 w-content-width mx-auto text-center">
          <div className="px-3.5 py-1.5 mb-1 text-sm card rounded-full w-fit inline-flex items-center gap-2 border border-border/50 shadow-xs">
            <Instagram className="w-4 h-4 text-accent" />
            <span className="font-medium">{tag}</span>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-base md:text-lg leading-snug text-center text-balance text-foreground/80"
          />

          <div className="mt-2">
            <Button
              text={`Follow ${handle}`}
              href={instagramUrl}
              variant="primary"
            />
          </div>
        </div>

        <div className="w-content-width mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
            {posts.map((post, idx) => (
              <ScrollReveal
                key={post.imageSrc}
                variant="slide-up"
                delay={idx * 0.08}
              >
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-card border border-border/40 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={post.imageSrc}
                    alt={post.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3 sm:p-4 text-white">
                    <div className="flex justify-between items-center w-full">
                      <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white">
                        <Instagram className="w-4 h-4" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-white/80 group-hover:text-white" />
                    </div>

                    <div className="flex flex-col gap-1">
                      {post.caption && (
                        <p className="text-xs sm:text-sm font-medium line-clamp-2 leading-tight text-white/95 drop-shadow-xs">
                          {post.caption}
                        </p>
                      )}
                      <div className="flex items-center gap-1.5 text-[11px] text-white/80 pt-1">
                        <Heart className="w-3 h-3 text-pink-400 fill-pink-400" />
                        <span>View on Instagram</span>
                      </div>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
