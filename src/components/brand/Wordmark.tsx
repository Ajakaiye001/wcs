import { cn } from "@/lib/cn";
import { site } from "@/config/site";
import { LOGO_NAME, LOGO_SYMBOL, LOGO_SYMBOL_REVERSED, LOGO_VIEWBOX } from "./logo-paths";

const FOREST_GREEN = "#183C2B";
const CHARCOAL = "#252B29";
/** The symbol's share of the horizontal lockup: x 0 to 154.56 of 801. */
const SYMBOL_VIEWBOX = "0 0 154.56 152";

/**
 * The Midlands Agri & Roofing Store logo (horizontal lockup), from the masters in brand/final/svg.
 *
 * tone="color": green symbol and charcoal name, for light backgrounds.
 * tone="light": one colour in currentColor, for dark backgrounds; uses the reversed symbol with wider furrows.
 * Size it by height with className (e.g. "h-10"); the width follows. The brand guidelines set a 200px minimum
 * width for the full lockup, so symbolOnlyOnSmallPhones swaps to the symbol alone below 360px.
 */
export function Wordmark({
  className,
  tone = "light",
  symbolOnlyOnSmallPhones = false,
}: {
  className?: string;
  tone?: "color" | "light";
  symbolOnlyOnSmallPhones?: boolean;
}) {
  const color = tone === "color";
  const symbol = (
    <path d={color ? LOGO_SYMBOL : LOGO_SYMBOL_REVERSED} fill={color ? FOREST_GREEN : "currentColor"} />
  );
  return (
    <span className={cn("inline-flex leading-none", className)}>
      {symbolOnlyOnSmallPhones && (
        <svg viewBox={SYMBOL_VIEWBOX} aria-hidden="true" focusable="false" className="block h-full w-auto min-[360px]:hidden">
          {symbol}
        </svg>
      )}
      <svg
        viewBox={LOGO_VIEWBOX}
        aria-hidden="true"
        focusable="false"
        className={cn("block h-full w-auto", symbolOnlyOnSmallPhones && "max-[359px]:hidden")}
      >
        {symbol}
        <path d={LOGO_NAME} fill={color ? CHARCOAL : "currentColor"} />
      </svg>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
