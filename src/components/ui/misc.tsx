import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Marks business information the business has not supplied yet.
 * Search the codebase for <ToConfirm to find every gap before launch.
 */
export function ToConfirm({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-xs border border-dashed border-current/45 px-2.5 py-1 text-small font-medium opacity-80",
        className,
      )}
    >
      <span aria-hidden="true" className="font-label text-[0.625rem]">
        To confirm
      </span>
      <span>{children}</span>
    </span>
  );
}

/** Section eyebrow: index number, label and a hairline. */
export function Eyebrow({
  index,
  children,
  className,
  tone = "ink",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "light";
}) {
  return (
    <p
      className={cn(
        "font-label flex items-center gap-3",
        tone === "light" ? "text-on-ink-muted" : "text-muted",
        className,
      )}
    >
      {index && <span className={cn("tabular", tone === "light" ? "text-cobalt-bright" : "text-cobalt")}>{index}</span>}
      <span>{children}</span>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-50" />
    </p>
  );
}
