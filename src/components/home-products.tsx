"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import biometricImage from "../../public/images/product-biometric.webp";
import entranceImage from "../../public/images/product-entrance.webp";
import gateImage from "../../public/images/product-gate-automation.webp";
import shutterImage from "../../public/images/product-shutter-garage.webp";
import { imageTransitionDuration, photoEntrance, prefersReducedMotion, subscribeToMotion } from "./carousel-motion";
import { SectionEntrance } from "./section-entrance";
import { contact, productGroups } from "./site-content";

const productImages: Record<string, { image: StaticImageData; alt: string }> = {
  "biometric-attendance": {
    image: biometricImage,
    alt: "Face recognition terminal, fingerprint attendance reader and contactless card reader on a studio display",
  },
  "entrance-access-control": {
    image: entranceImage,
    alt: "Stainless steel tripod turnstile and glass-wing pedestrian access gates",
  },
  "gate-automation-systems": {
    image: gateImage,
    alt: "Motorised sliding driveway gate with its drive motor and track visible",
  },
  "shutter-garage-systems": {
    image: shutterImage,
    alt: "Motorised rolling shutter beside a modern sectional garage door",
  },
};

type GalleryState = {
  index: number;
  previous: number | null;
  direction: "forward" | "backward" | null;
};

const galleryArrow = "grid size-10 cursor-pointer place-items-center rounded-full border border-white/65 bg-night/45 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:border-white/30 disabled:text-white/40 disabled:hover:bg-night/45 sm:size-11";

function subscribeToFragment(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function getFragment() {
  return window.location.hash.slice(1);
}

function selectCategory(id: string) {
  const hash = `#${id}`;
  if (window.location.hash === hash) return;
  const oldURL = window.location.href;
  window.history.pushState(null, "", hash);
  window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: window.location.href }));
}

export function HomeProducts() {
  const fragment = useSyncExternalStore(subscribeToFragment, getFragment, () => "");
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => false);
  const requestedIndex = Math.max(0, productGroups.findIndex((group) => (
    group.id === fragment || group.items.some((item) => item.id === fragment)
  )));
  const [gallery, setGallery] = useState<GalleryState>({ index: requestedIndex, previous: null, direction: null });

  if (gallery.index !== requestedIndex && (gallery.previous === null || reducedMotion)) {
    setGallery({
      index: requestedIndex,
      previous: reducedMotion ? null : gallery.index,
      direction: reducedMotion ? null : requestedIndex > gallery.index ? "forward" : "backward",
    });
  }

  const selected = productGroups[gallery.index];
  const selectedItem = selected.items.find((item) => item.id === fragment)?.id;

  useEffect(() => {
    if (gallery.previous === null) return;
    const timer = window.setTimeout(() => {
      setGallery((current) => ({ ...current, previous: null }));
    }, reducedMotion ? 0 : imageTransitionDuration);
    return () => window.clearTimeout(timer);
  }, [gallery.index, gallery.previous, reducedMotion]);

  useEffect(() => {
    if (selectedItem) {
      const wideScreen = window.matchMedia("(min-width: 64rem)").matches;
      const target = wideScreen ? "product-showcase" : selectedItem;
      document.getElementById(target)?.scrollIntoView({ block: "start" });
    }
  }, [selectedItem]);

  return (
    <section
      id="products"
      aria-labelledby="product-heading"
      className="scroll-mt-24 bg-[#102d2b] bg-linear-to-br from-[#173b35] via-[#102d2b] to-[#102623] text-white"
    >
      <SectionEntrance className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-17 lg:px-10 lg:py-18">
        <div className="mb-7 grid items-end gap-4 sm:mb-8 lg:grid-cols-[1.6fr_.8fr] lg:gap-14">
          <div data-reveal="copy" className="section-reveal">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold tracking-[.18em] text-[#a5d6c8] uppercase before:h-px before:w-6 before:bg-current sm:mb-5">
              Our products
            </p>
            <h2 id="product-heading" className="text-[clamp(2.65rem,5vw,4.6rem)] leading-[1.03] font-medium tracking-[-.045em] text-[#f3f5ef]">
              Hardware for <span className="inline-block text-[#a9e1d2]">better access.</span>
            </h2>
          </div>
          <p data-reveal="copy" className="section-reveal max-w-[350px] text-[15px] leading-relaxed text-[#c3d8d1] sm:text-[17px] lg:mb-1 lg:[--reveal-delay:130ms]">
            From attendance readers to automated entrances, explore the systems we supply, install and support.
          </p>
        </div>

        <div
          data-reveal="copy"
          className="section-reveal grid grid-cols-2 gap-x-3 border-y border-white/20 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-6"
          role="group"
          aria-label="Product categories"
        >
          {productGroups.map((group) => {
            const active = group.id === selected.id;
            return (
              <button
                key={group.id}
                id={group.id}
                type="button"
                aria-pressed={active}
                aria-controls="product-showcase"
                onClick={() => selectCategory(group.id)}
                className={`group relative flex min-h-[83px] min-w-0 cursor-pointer scroll-mt-24 items-center gap-2.5 px-0 py-3 text-left transition-colors outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#a9e1d2] max-lg:nth-[-n+2]:border-b max-lg:nth-[-n+2]:border-white/15 sm:gap-3 lg:min-h-[90px] ${active ? "text-white" : "text-[#bbd0c9] hover:text-white"}`}
              >
                <span className={`relative aspect-square w-12 shrink-0 overflow-hidden rounded-sm bg-[#c1cec4] transition-[opacity,box-shadow] duration-300 sm:w-[62px] lg:w-15 xl:w-[68px] ${active ? "opacity-100 ring-1 ring-[#a9e1d2]/65" : "opacity-72 group-hover:opacity-100"}`}>
                  <Image
                    src={productImages[group.id].image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 68px, (min-width: 640px) 62px, 48px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                  />
                </span>
                <span className="min-w-0 text-[12px] leading-snug font-medium sm:text-sm lg:text-[14px] xl:text-[15px]">
                  {group.name}
                </span>
                <ArrowUpRight aria-hidden="true" className={`ml-auto hidden size-4 shrink-0 transition-colors xl:block ${active ? "text-[#a9e1d2]" : "text-[#85a79b] group-hover:text-white"}`} strokeWidth={1.6} />
                <span aria-hidden="true" className={`absolute inset-x-0 -bottom-px h-0.5 origin-left bg-[#a9e1d2] transition-transform duration-400 motion-reduce:transition-none ${active ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            );
          })}
        </div>

        <div id="product-showcase" className="mt-6 grid scroll-mt-24 gap-7 sm:mt-7 sm:gap-9 lg:min-h-[490px] lg:grid-cols-[1.42fr_1fr] lg:items-center lg:gap-11 xl:gap-14">
          <figure className="min-w-0">
            <div data-reveal="photo" className="section-reveal relative isolate aspect-[1.5] sm:aspect-[1.55] lg:aspect-[1.42]">
              <div data-reveal-mask className="absolute inset-0 isolate overflow-hidden rounded-lg bg-[#b5c2b6]">
                {productGroups.map((group, index) => {
                  const active = gallery.index === index;
                  const previous = gallery.previous === index;
                  const wipe = active && gallery.direction ? photoEntrance[gallery.direction] : "";
                  const { image, alt } = productImages[group.id];
                  return (
                    <div
                      key={group.id}
                      aria-hidden={!active}
                      className={`absolute inset-0 ${active ? `z-10 ${wipe}` : previous ? "opacity-100 motion-reduce:opacity-0" : "opacity-0"}`}
                    >
                      <div className={`absolute inset-0 ${wipe ? "motion-safe:animate-hero-settle" : ""}`}>
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          placeholder="blur"
                          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1279px) 54vw, 690px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  );
                })}
                <div className="absolute right-3 bottom-3 z-20 flex gap-2 sm:right-5 sm:bottom-5">
                  <button type="button" aria-label="Previous product category" disabled={requestedIndex === 0} onClick={() => selectCategory(productGroups[requestedIndex - 1].id)} className={galleryArrow}>
                    <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  </button>
                  <button type="button" aria-label="Next product category" disabled={requestedIndex === productGroups.length - 1} onClick={() => selectCategory(productGroups[requestedIndex + 1].id)} className={galleryArrow}>
                    <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </figure>

          <div className="grid min-w-0 items-start">
            {productGroups.map((group, index) => {
              const active = gallery.index === index;
              const previous = gallery.previous === index;
              return (
                <div
                  key={group.id}
                  hidden={!active && !previous}
                  aria-hidden={!active}
                  inert={!active}
                  className={`col-start-1 row-start-1 min-w-0 ${active ? "relative z-10" : "pointer-events-none motion-safe:animate-product-copy-out motion-reduce:invisible"}`}
                >
                  <div data-reveal="copy" className="section-reveal [--reveal-delay:190ms]">
                    <h3 aria-live="polite" className="text-[clamp(1.8rem,3.1vw,2.7rem)] leading-[1.06] font-medium tracking-[-.04em] text-[#f3f5ef]">
                      {group.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#c3d8d1] sm:max-w-[400px] sm:text-[15px]">
                      {group.description}
                    </p>
                  </div>

                  <ul data-reveal="copy" className={`section-reveal mt-6 border-t border-white/20 [--reveal-delay:255ms] sm:mt-7 ${group.items.length > 5 ? "grid gap-x-5 sm:grid-cols-2" : ""}`}>
                    {group.items.map((item) => (
                      <li
                        key={item.id}
                        id={item.id}
                        className={`scroll-mt-26 border-b border-white/20 transition-colors ${selectedItem === item.id ? "bg-white/9 text-[#c3f2e4]" : "text-[#e6eeea]"}`}
                      >
                        <a
                          href={`${contact.emailHref}?subject=${encodeURIComponent(`Product enquiry | ${item.name}`)}`}
                          aria-label={`Enquire about ${item.name}`}
                          className="group flex min-h-10 items-center justify-between gap-3 py-2.5 text-[13px] font-medium leading-snug transition-colors hover:text-[#a9e1d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a9e1d2] sm:text-sm"
                        >
                          <span>{item.name}</span>
                          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#a9e1d2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" strokeWidth={1.7} />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div data-reveal="copy" className="section-reveal mt-7 [--reveal-delay:330ms] sm:mt-8">
                    <a
                      href={`${contact.emailHref}?subject=${encodeURIComponent(`Product enquiry | ${group.name}`)}`}
                      className="group inline-flex min-h-11 items-center gap-5 rounded-full bg-[#a9e1d2] py-1.5 pr-1.5 pl-4 font-medium text-[#153c34] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a9e1d2] sm:min-h-12 sm:pl-5"
                    >
                      <span className="text-[13px] sm:text-sm">Get product advice</span>
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#163d35] text-white sm:size-9">
                        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" strokeWidth={1.7} />
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SectionEntrance>
    </section>
  );
}
