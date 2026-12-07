import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/**
 * TEMPORARY text-based brand treatment. Replace with the approved logo when supplied:
 * drop the SVG into /public/brand/ and swap this component's contents for an <Image>.
 */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 leading-none sm:gap-3", className)}>
      <span
        aria-hidden="true"
        className="font-display text-[1.3rem] uppercase tracking-[-0.03em] sm:text-[1.55rem]"
        style={{ fontVariationSettings: '"wdth" 125', fontWeight: 880 }}
      >
        Leinster
      </span>
      {!compact && (
        <span aria-hidden="true" className="flex flex-col gap-[3px] border-l border-current/30 pl-2.5 sm:pl-3">
          <span className="font-label text-[0.625rem] tracking-[0.16em]">Cladding &amp;</span>
          <span className="font-label text-[0.625rem] tracking-[0.16em] opacity-70">Agri Store</span>
        </span>
      )}
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
