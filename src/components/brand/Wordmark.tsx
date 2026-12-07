import { cn } from "@/lib/cn";

/**
 * TEMPORARY text-based brand treatment. Replace with the approved WCS logo when supplied:
 * drop the SVG into /public/brand/ and swap this component's contents for an <Image>.
 */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3 leading-none", className)}>
      <span
        aria-hidden="true"
        className="font-display text-[1.65rem] tracking-[-0.045em] sm:text-[1.85rem]"
        style={{ fontVariationSettings: '"wdth" 125', fontWeight: 880 }}
      >
        WCS
      </span>
      {!compact && (
        <span aria-hidden="true" className="hidden flex-col gap-[3px] border-l border-current/30 pl-3 xs:flex">
          <span className="font-label text-[0.625rem] tracking-[0.16em]">Westmeath</span>
          <span className="font-label text-[0.625rem] tracking-[0.16em] opacity-70">Cladding Supplies</span>
        </span>
      )}
      <span className="sr-only">WCS, Westmeath Cladding Supplies</span>
    </span>
  );
}
