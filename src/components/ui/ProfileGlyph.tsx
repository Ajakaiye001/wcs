import type { CSSProperties } from "react";
import type { ProfileKind } from "@/data/types";

/**
 * Single-stroke cross-section drawings of each product, as seen end-on.
 * Used as category marks, section dividers and the product image fallback.
 * Drawn in a 120 × 40 box; strokes do not scale with size.
 */

function wave(periods: number, width: number, mid: number, amp: number) {
  const p = width / periods;
  let d = `M0 ${mid}`;
  for (let i = 0; i < periods; i++) {
    const x = i * p;
    d += ` C ${x + p * 0.18} ${mid - amp}, ${x + p * 0.32} ${mid - amp}, ${x + p / 2} ${mid}`;
    d += ` S ${x + p * 0.82} ${mid + amp}, ${x + p} ${mid}`;
  }
  return d;
}

function ribs(count: number, width: number, base: number, top: number, ribW: number, slope: number, stiffeners = 0) {
  const pitch = width / count;
  let d = `M0 ${base}`;
  for (let i = 0; i < count; i++) {
    const x0 = i * pitch;
    const panStart = x0;
    const ribStart = x0 + pitch - ribW - slope * 2;
    if (stiffeners) {
      const step = (ribStart - panStart) / (stiffeners + 1);
      for (let s = 1; s <= stiffeners; s++) {
        const sx = panStart + step * s;
        d += ` L${sx - 1.6} ${base} L${sx - 0.6} ${base - 1.6} L${sx + 0.6} ${base - 1.6} L${sx + 1.6} ${base}`;
      }
    }
    d += ` L${ribStart} ${base} L${ribStart + slope} ${top} L${ribStart + slope + ribW} ${top} L${ribStart + slope * 2 + ribW} ${base}`;
  }
  d += ` L${width} ${base}`;
  return d;
}

const paths: Record<ProfileKind, { d: string[]; faint?: string[] }> = {
  corrugated: { d: [wave(6, 120, 20, 13)] },
  polycarbonate: { d: [wave(6, 120, 18, 12)], faint: [wave(6, 120, 23, 12)] },
  box: { d: [ribs(4, 120, 31, 9, 7, 4.5)] },
  roof: { d: [ribs(4, 120, 30, 13, 5, 3.5, 2)] },
  flashing: {
    d: ["M10 33 L13 30.5 L60 8 L107 30.5 L110 33"],
    faint: ["M22 33 H98"],
  },
  fixings: {
    d: [
      "M24 11 V29",
      "M24 13.5 H31 V26.5 H24",
      "M31 17 H86 L96 20 L86 23 H31",
      "M38 17 L41 23 M45 17 L48 23 M52 17 L55 23 M59 17 L62 23 M66 17 L69 23 M73 17 L76 23 M80 17 L83 23",
    ],
    faint: ["M18 8 V32"],
  },
  sealant: {
    d: [
      "M14 13 H70 V27 H14 Z",
      "M70 16 H78 L100 19 V21 L78 24 H70",
      "M8 15 V25 M8 20 H14",
    ],
    faint: ["M100 20 C 104 20, 106 26, 112 26"],
  },
  zpurlin: { d: ["M88 13 L86.5 6 H62 V34 H36.5 L35 27"] },
  led: {
    d: ["M60 3 V10", "M50 10 H70 L86 25 H34 Z", "M40 25 V28 H80 V25"],
    faint: ["M46 32 L40 38", "M60 32 V38", "M74 32 L80 38"],
  },
  beam: {
    d: ["M38 6 H82", "M60 6 V34", "M38 34 H82"],
    faint: ["M38 6 V9 M82 6 V9 M38 34 V31 M82 34 V31"],
  },
  paint: {
    d: ["M40 12 H80 L77 35 H43 Z", "M40 12 C 44 3, 76 3, 80 12"],
    faint: ["M44 20 H76"],
  },
  agri: {
    d: ["M14 6 V35", "M106 6 V35", "M14 10 H106", "M14 18 H106", "M14 26 H106", "M14 34 H106"],
    faint: ["M14 34 L60 10"],
  },
  timber: {
    d: ["M38 6 H82 V34 H38 Z"],
    faint: [
      "M46 34 C 46 24, 54 18, 66 18 C 74 18, 82 22, 82 26",
      "M54 34 C 54 28, 59 25, 66 25 C 72 25, 76 27, 78 30",
    ],
  },
};

export function ProfileGlyph({
  kind,
  className,
  strokeWidth = 1.5,
  draw = false,
  title,
}: {
  kind: ProfileKind;
  className?: string;
  strokeWidth?: number;
  /** Animate the stroke drawing in (uses .draw-line). */
  draw?: boolean;
  title?: string;
}) {
  const shape = paths[kind];
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      {shape.faint?.map((d, i) => (
        <path key={`f${i}`} d={d} strokeWidth={strokeWidth} opacity={0.4} vectorEffect="non-scaling-stroke" />
      ))}
      {shape.d.map((d, i) => (
        <path
          key={i}
          d={d}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
          pathLength={draw ? 1 : undefined}
          className={draw ? "draw-line" : undefined}
          style={draw ? ({ "--len": 1, "--d": `${300 + i * 120}ms` } as CSSProperties) : undefined}
        />
      ))}
    </svg>
  );
}

/** Long repeating profile line for section dividers and the hero. */
export function ProfileLine({
  kind = "corrugated",
  className,
  periods = 24,
  draw = false,
}: {
  kind?: "corrugated" | "box";
  className?: string;
  periods?: number;
  draw?: boolean;
}) {
  const width = periods * 40;
  const d = kind === "corrugated" ? wave(periods, width, 20, 12) : ribs(periods / 2, width, 30, 8, 10, 6);
  return (
    <svg
      viewBox={`0 0 ${width} 40`}
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        d={d}
        strokeWidth={1.25}
        vectorEffect="non-scaling-stroke"
        pathLength={draw ? 1 : undefined}
        className={draw ? "draw-line" : undefined}
        style={draw ? ({ "--len": 1 } as CSSProperties) : undefined}
      />
    </svg>
  );
}
