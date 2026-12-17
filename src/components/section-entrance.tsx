"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function SectionEntrance({ children, className }: { children: ReactNode; className: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const elements = root.querySelectorAll("[data-reveal]");
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio <= 0.035) {
            entry.target.setAttribute("data-reveal-state", "waiting");
          } else if (entry.intersectionRatio >= 0.1 && entry.target.getAttribute("data-reveal-state") === "waiting") {
            const fromAbove = entry.rootBounds && entry.boundingClientRect.top < entry.rootBounds.top;
            entry.target.setAttribute("data-reveal-direction", fromAbove ? "up" : "down");
            entry.target.setAttribute("data-reveal-state", "entered");
          }
        }
      },
      { rootMargin: `-${headerHeight}px 0px 0px`, threshold: [0, 0.035, 0.1] },
    );

    for (const element of elements) {
      element.setAttribute("data-reveal-state", "waiting");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) {
        element.removeAttribute("data-reveal-state");
        element.removeAttribute("data-reveal-direction");
      }
    };
  }, []);

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
