import { useButtonClick } from "@/hooks/useButtonClick";

type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

type FooterColumn = {
  title: string;
  items: FooterLink[];
};

type FooterSimpleCardProps = {
  brand: string;
  logoImageSrc?: string;
  tagline?: string;
  subline?: string;
  disclaimer?: string;
  columns: FooterColumn[];
  copyright: string;
  links: FooterLink[];
};

const FooterLinkItem = ({ label, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      className="text-base hover:opacity-75 transition-opacity cursor-pointer text-left"
    >
      {label}
    </button>
  );
};

const FooterBottomLink = ({ label, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      className="text-sm opacity-50 hover:opacity-75 transition-opacity cursor-pointer text-left"
    >
      {label}
    </button>
  );
};

const FooterSimpleCard = ({
  brand,
  logoImageSrc,
  tagline,
  subline,
  disclaimer,
  columns,
  copyright,
  links,
}: FooterSimpleCardProps) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="w-full py-20">
      <div className="w-content-width mx-auto p-8 md:p-10 rounded-lg card flex flex-col gap-8">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 justify-between items-start">
          <div className="flex flex-col gap-3 max-w-md">
            {logoImageSrc ? (
              <a href="/" className="inline-block">
                <img
                  src={logoImageSrc}
                  alt={brand}
                  className="h-14 md:h-16 w-auto object-contain brightness-0 opacity-90 transition-opacity hover:opacity-100"
                />
              </a>
            ) : (
              <h2 className="text-3xl md:text-4xl font-serif font-semibold">{brand}</h2>
            )}
            {tagline && (
              <p className="text-lg md:text-xl font-serif italic text-accent font-light">
                "{tagline}"
              </p>
            )}
            {subline && (
              <p className="text-xs md:text-sm text-muted-foreground font-medium leading-relaxed">
                {subline}
              </p>
            )}
          </div>

          <div className="w-full md:w-fit flex flex-wrap gap-y-8 md:gap-12">
            {columns.map((column) => (
              <div key={column.title} className="w-1/2 md:w-auto flex flex-col items-start gap-3">
                <h3 className="text-xs uppercase tracking-wider opacity-60 font-semibold">{column.title}</h3>
                {column.items.map((item) => (
                  <FooterLinkItem key={item.label} label={item.label} href={item.href} onClick={item.onClick} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {disclaimer && (
          <div className="pt-6 border-t border-foreground/10">
            <p className="text-xs text-muted-foreground/80 leading-relaxed max-w-3xl">
              {disclaimer}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-foreground/10">
          <span className="text-sm opacity-50">{copyright}</span>
          <div className="flex flex-wrap items-center gap-4">
            {links.map((link) => (
              <FooterBottomLink key={link.label} label={link.label} href={link.href} onClick={link.onClick} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSimpleCard;
