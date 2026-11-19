import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  light?: boolean;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, id, light, action, className }: Props) {
  return (
    <Reveal className={cn("section-heading mb-12 flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        <p className={cn("eyebrow", light ? "text-gold" : "text-gold-text")}>{eyebrow}</p>
        <h2
          id={id}
          className={cn(
            "mt-3.5 font-display text-4xl font-semibold leading-[1.05] md:text-[56px]",
            light ? "text-cream" : "text-brown-800",
          )}
        >
          {title}
        </h2>
        {intro ? (
          <p className={cn("mt-4 text-[17px] leading-relaxed", light ? "text-cream-muted" : "text-muted")}>{intro}</p>
        ) : null}
      </div>
      {action}
    </Reveal>
  );
}
