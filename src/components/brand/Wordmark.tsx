import Image from "next/image";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/**
 * The Midlands Agri & Roofing Store logo, from the client's own artwork (brand/logo/LOGO.png).
 * public/brand/ holds transparent versions cut from it: horizontal, stacked and symbol, in green and white.
 *
 * tone="color": green, for light backgrounds. tone="light": white, for dark backgrounds.
 * Size it by height with className (e.g. "h-10"); the width follows.
 * symbolOnlyOnSmallPhones swaps to the symbol alone below 360px, where the full logo doesn't fit the header.
 */
const HORIZONTAL = { width: 1324, height: 270 };
const SYMBOL = { width: 422, height: 296 };

export function Wordmark({
  className,
  tone = "light",
  symbolOnlyOnSmallPhones = false,
  priority = false,
}: {
  className?: string;
  tone?: "color" | "light";
  symbolOnlyOnSmallPhones?: boolean;
  priority?: boolean;
}) {
  const shade = tone === "color" ? "green" : "white";
  return (
    <span className={cn("inline-flex leading-none", className)}>
      {symbolOnlyOnSmallPhones && (
        <Image
          src={`/brand/logo-symbol-${shade}.png`}
          alt=""
          {...SYMBOL}
          priority={priority}
          sizes="60px"
          className="block h-full w-auto min-[360px]:hidden"
        />
      )}
      <Image
        src={`/brand/logo-horizontal-${shade}.png`}
        alt=""
        {...HORIZONTAL}
        priority={priority}
        sizes="(min-width: 640px) 240px, 200px"
        className={cn("block h-full w-auto", symbolOnlyOnSmallPhones && "max-[359px]:hidden")}
      />
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
