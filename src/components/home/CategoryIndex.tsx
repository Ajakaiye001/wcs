"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { images } from "@/config/images";
import type { Category } from "@/data/types";
import { cn } from "@/lib/cn";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { ArrowRight } from "@/components/ui/Icons";

type Item = Pick<Category, "name" | "summary" | "image" | "profile" | "order"> & { slug: string; count: number; href: string };

/**
 * The product range as an index. On desktop, hovering or focusing a row wipes its
 * photo into the sticky preview; on mobile each row carries its own thumbnail.
 */
export function CategoryIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string>(items[0].slug);
  const [previous, setPrevious] = useState<string | null>(null);

  const activate = (slug: string) => {
    if (slug === active) return;
    setPrevious(active);
    setActive(slug);
  };

  const current = items.find((i) => i.slug === active) ?? items[0];

  return (
    <div className="grid-12 gap-y-10">
      {/* Sticky preview (desktop) */}
      <div className="col-span-5 hidden lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
            {items.map((item) => {
              const img = images[item.image];
              const state = item.slug === active ? "current" : item.slug === previous ? "previous" : "idle";
              return (
                <div
                  key={item.slug}
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0",
                    state === "current" &&
                      "z-20 [clip-path:inset(0_0_0_0)] transition-[clip-path] duration-[900ms] ease-(--ease-out-expo)",
                    state === "previous" && "z-10 [clip-path:inset(0_0_0_0)]",
                    state === "idle" && "z-0 [clip-path:inset(100%_0_0_0)]",
                  )}
                >
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(min-width: 1440px) 560px, 40vw"
                    className={cn(
                      "object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo)",
                      state === "current" ? "scale-100" : "scale-[1.08]",
                    )}
                    style={{ objectPosition: img.focus }}
                  />
                </div>
              );
            })}
            <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 bg-linear-to-t from-ink/75 to-transparent p-6 pt-20 text-paper">
              <div>
                <p className="font-label text-paper/70">
                  {String(current.order).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <p className="mt-2 font-wide text-h3 font-semibold">{current.name}</p>
              </div>
              <ProfileGlyph kind={current.profile} className="h-8 w-24 shrink-0 text-paper" strokeWidth={1.6} />
            </div>
          </div>
        </div>
      </div>

      {/* Index list */}
      <ol className="col-span-12 border-t border-line lg:col-span-7">
        {items.map((item) => {
          const img = images[item.image];
          const isActive = item.slug === active;
          return (
            <li key={item.slug} className="border-b border-line" data-reveal>
              <Link
                href={item.href}
                onMouseEnter={() => activate(item.slug)}
                onFocus={() => activate(item.slug)}
                className="group relative isolate flex items-center gap-4 py-5 sm:gap-6 sm:py-7 lg:py-8"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 -right-3 -left-3 -z-10 bg-paper-2 opacity-0 transition-opacity duration-500 sm:-right-5 sm:-left-5",
                    "group-hover:opacity-100 group-focus-visible:opacity-100",
                    isActive && "lg:opacity-100",
                  )}
                />
                <span className="font-label tabular w-6 shrink-0 self-start pt-2 text-muted sm:pt-3">
                  {String(item.order).padStart(2, "0")}
                </span>

                {/* Mobile thumbnail */}
                <span className="relative block size-20 shrink-0 overflow-hidden bg-paper-3 sm:size-24 lg:hidden">
                  <Image src={img.src} alt="" fill sizes="96px" className="object-cover" style={{ objectPosition: img.focus }} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-4">
                    <span className="font-display text-[clamp(1.5rem,1rem+2vw,2.75rem)] leading-[1] transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2">
                      {item.name}
                    </span>
                  </span>
                  <span className="mt-2 block max-w-[52ch] text-small text-muted sm:text-body">{item.summary}</span>
                </span>

                <span className="hidden shrink-0 flex-col items-end gap-3 sm:flex">
                  <ProfileGlyph
                    kind={item.profile}
                    className={cn(
                      "h-7 w-20 transition-colors duration-500",
                      isActive ? "lg:text-cobalt" : "text-ink/45",
                      "group-hover:text-cobalt",
                    )}
                    strokeWidth={1.5}
                  />
                  <span className="font-label inline-flex items-center gap-2 text-ink">
                    {item.count > 0 ? `Shop ${item.count}` : "Explore"}
                    <ArrowRight className="h-2.5 w-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
                  </span>
                </span>
                <ArrowRight className="h-3 w-5 shrink-0 text-ink sm:hidden" />
                <span className="sr-only">
                  , {item.count} {item.count === 1 ? "product" : "products"}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
