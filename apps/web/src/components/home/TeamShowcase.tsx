'use client';

import { motion } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

export function TeamShowcase({
  portraits,
  names,
  children,
}: {
  portraits: ReactNode[];
  names: string[];
  children: ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia?.(
      '(min-width: 820px) and (prefers-reduced-motion: no-preference)',
    );
    if (!desktop) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!desktop.matches || !list.current) {
        setActive(null);
        return;
      }

      const midpoint = window.innerHeight / 2;
      let index = 0;
      for (const [position, row] of Array.from(list.current.children).entries()) {
        if (row.getBoundingClientRect().top > midpoint) break;
        index = position;
      }
      setActive(index);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    desktop.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      desktop.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div
      data-showcase={active === null ? undefined : ''}
      className="group/showcase data-showcase:grid data-showcase:grid-cols-2 data-showcase:gap-12 lg:data-showcase:gap-20"
    >
      <ul ref={list} className="space-y-12 group-data-showcase/showcase:space-y-0">
        {children}
      </ul>

      {active !== null && (
        <div className="sticky top-24 w-full max-w-[min(28rem,54svh)] self-start justify-self-center">
          <div aria-hidden="true" className="relative isolate">
            <div className="absolute inset-1 -z-10 rotate-[4deg] rounded-[1.5rem] border border-[#8c9e83] bg-[#293628]" />
            <div className="absolute inset-1 -z-10 -rotate-[4deg] rounded-[1.5rem] border border-[#a76e44] bg-[#312319]" />
            <div className="grid overflow-hidden rounded-[1.5rem] bg-[#dbccb4] ring-1 ring-white/15">
              {portraits.map((portrait, index) => {
                const offset = Math.sign(index - active);
                return (
                  <motion.div
                    key={index}
                    data-active={offset === 0 ? 'true' : undefined}
                    className="col-start-1 row-start-1"
                    initial={false}
                    animate={{
                      opacity: offset === 0 ? 1 : 0,
                      x: offset * 48,
                      rotate: offset * 4,
                      scale: offset === 0 ? 1 : 0.96,
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {portrait}
                  </motion.div>
                );
              })}
            </div>
          </div>
          {names.length > 1 && (
            <div role="group" aria-label="Team profiles" className="mt-5 grid gap-1.5">
              {names.map((name, index) => (
                <button
                  key={index}
                  type="button"
                  aria-current={active === index ? 'true' : undefined}
                  className="group/profile flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground aria-[current=true]:bg-accent aria-[current=true]:text-foreground"
                  onClick={() => {
                    const row = list.current?.children[index];
                    if (!row) return;
                    const top = row.getBoundingClientRect().top + window.scrollY;
                    window.scrollTo({
                      top: top - window.innerHeight * 0.25,
                      behavior: 'smooth',
                    });
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs tabular-nums group-aria-[current=true]/profile:text-primary"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">{name}</span>
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-6 origin-right scale-x-0 rounded-full bg-primary transition-transform duration-300 group-aria-[current=true]/profile:scale-x-100"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
