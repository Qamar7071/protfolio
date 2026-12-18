import { cn } from "@/lib/utils";
import { Reveal } from "@/components/fx/Reveal";

/* -------------------------------------------------------------------------- */
/*  SectionHeader — product-page style: small eyebrow, big title, subtitle.   */
/*  Centered by default; align="left" for split layouts.                      */
/* -------------------------------------------------------------------------- */
export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  /** part of the title shown with the brand gradient */
  highlight?: string;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  children?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <Reveal
      y={20}
      className={cn("mb-12 md:mb-16", center ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}
    >
      <p className={cn("eyebrow", center && "justify-center")}>
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-brand-2" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-fg">
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-gradient">{highlight}</span>
          </>
        )}
      </h2>
      {description && <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">{description}</p>}
      {children}
    </Reveal>
  );
}
