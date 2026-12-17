"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function isPastOpeningScreen() {
  return window.scrollY >= window.innerHeight * 0.85;
}

export function BackToTop() {
  const visible = useSyncExternalStore(subscribeToScroll, isPastOpeningScreen, () => false);

  return (
    <button
      type="button"
      aria-label="Back to top"
      inert={!visible}
      onClick={() => {
        document.getElementById("top")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
      className={`group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-12 cursor-pointer place-items-center rounded-full border border-[#b6e7d2]/55 bg-linear-to-br from-[#2b6557] to-[#102d29] text-white shadow-[0_9px_25px_-7px_#0b30294d,inset_0_1px_0_#ffffff24] transition-[opacity,translate,box-shadow] duration-300 ease-out hover:shadow-[0_12px_30px_-6px_#0b302985,inset_0_1px_0_#ffffff36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade motion-reduce:transition-none sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:size-[52px] ${visible ? "visible opacity-100" : "pointer-events-none invisible opacity-0 motion-safe:translate-y-2"}`}
    >
      <ArrowUp aria-hidden="true" className="size-[19px] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5" strokeWidth={1.75} />
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-full mr-2.5 hidden -translate-y-1/2 rounded-full bg-night px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none sm:block">
        Back to top
      </span>
    </button>
  );
}
