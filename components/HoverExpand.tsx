"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type WorkItem = {
  src: string;
  alt: string;
  code: string;
  title: string;
  category: string;
  /** A sentence or two about the project (shown on phones). */
  blurb?: string;
  /** Link to the project or case study. */
  href?: string;
  /** The song on repeat while building it ("Song — Artist"). */
  track?: string;
  /** The problem you spotted, in a line. */
  problem?: string;
  /** What you built to solve it, in a line. */
  solution?: string;
};

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

/** Panel sizes in px, scaled so the whole strip always fits on screen. */
function usePanelSize(count: number) {
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const update = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const mobile = vp.w < 768;
  if (mobile) {
    return { mobile, open: clamp(vp.h * 0.3, 180, 280), closed: 30, height: 0 };
  }
  // Fill the screen: the strip spans most of the width and the room left
  // under the title, with the open panel taking the lion's share.
  const strip = Math.min(vp.w - 160, 1560);
  const closed = clamp(vp.w * 0.045, 44, 84);
  const open = strip - (count - 1) * (closed + 4);
  return { mobile, open, closed, height: clamp(vp.h - 380, 300, 600) };
}

/**
 * Based on Skiper 52 HoverExpand_001 by @gurvinder-singh02 — Skiper UI
 * (https://gxuri.me). Hover (or tap) opens a project. A row on desktop,
 * a stacked accordion on phones; always fully visible.
 */
export const HoverExpand_001 = ({
  images,
  className,
  show = true,
}: {
  images: WorkItem[];
  className?: string;
  show?: boolean;
}) => {
  const [active, setActive] = useState(0);
  const { mobile, open, closed, height } = usePanelSize(images.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      className={cn("relative flex w-full justify-center px-5", className)}
    >
      {/* Solid backing fills the gaps, so the line passes cleanly behind. */}
      <div data-line-gallery className="flex w-[80%] flex-col gap-1 bg-paper md:w-fit md:flex-row">
        {images.map((image, index) => {
          const isActive = active === index;
          return (
            <motion.div
              key={image.src}
              className="relative shrink-0 cursor-pointer overflow-hidden rounded-3xl"
              initial={false}
              animate={
                mobile
                  ? { width: "100%", height: isActive ? open : closed }
                  : { width: isActive ? open : closed, height }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(index)}
              onHoverStart={() => setActive(index)}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute z-10 h-full w-full bg-gradient-to-tr from-black/95 via-black/65 to-black/0"
                  />
                )}
              </AnimatePresence>
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.15 }}
                    className="absolute z-20 flex h-full w-full items-end justify-between p-5"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">{image.category}</p>
                      <p className="mt-1 whitespace-nowrap font-serif text-3xl text-white">{image.title}</p>
                      {(image.problem || image.solution) && (
                        <dl className="mt-3 w-[min(520px,34vw)] space-y-2 text-[13px] [@media(min-height:860px)]:text-[14px] leading-snug text-white/85">
                          {image.problem && (
                            <div className="flex gap-2">
                              <dt className="w-16 shrink-0 text-[9px] uppercase tracking-[0.2em] text-white/50">Problem</dt>
                              <dd>{image.problem}</dd>
                            </div>
                          )}
                          {image.solution && (
                            <div className="flex gap-2">
                              <dt className="w-16 shrink-0 text-[9px] uppercase tracking-[0.2em] text-white/50">Solution</dt>
                              <dd>{image.solution}</dd>
                            </div>
                          )}
                        </dl>
                      )}
                      {image.track && (
                        <p className="mt-2 whitespace-nowrap text-[11px] text-white/60">♪ Built to {image.track}</p>
                      )}
                    </div>
                    <p className="text-xs text-white/50">{image.code}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <img src={image.src} className="size-full object-cover object-[50%_15%]" alt={image.alt} />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
