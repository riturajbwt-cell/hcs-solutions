"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import attendanceImage from "../../public/images/hero-video-biometric.webp";
import entranceImage from "../../public/images/hero-video-pedestrian.webp";
import vehicleImage from "../../public/images/hero-video-vehicle.webp";
import { imageTransitionDuration, photoEntrance, prefersReducedMotion, subscribeToMotion } from "./carousel-motion";

const slideDuration = 5000;

const scenes = [
  {
    name: "Pedestrian access",
    eyebrow: "Entrance & access control",
    headline: "Make an",
    emphasis: "entrance.",
    description: "Give people a smoother way through busy entrances with turnstiles, flap barriers and speed gates.",
    link: "Explore pedestrian access",
    href: "#pedestrian-access-management",
    image: entranceImage,
    video: "/videos/hero-pedestrian.mp4",
    alt: "A person passing through glass speed gates in a contemporary office atrium",
    crop: "object-[center_57%]",
  },
  {
    name: "Vehicle access",
    eyebrow: "Vehicle access & parking",
    headline: "Keep traffic",
    emphasis: "moving.",
    description: "Make arrivals easier for staff, residents and visitors with automated gates and boom barriers.",
    link: "Explore vehicle access",
    href: "#vehicle-access-parking",
    image: vehicleImage,
    video: "/videos/hero-vehicle.mp4",
    alt: "An automated boom barrier controlling entry to a business campus at dusk",
    crop: "object-[68%_60%] md:object-[center_60%]",
  },
  {
    name: "Biometric attendance",
    eyebrow: "Biometric attendance",
    headline: "Every shift",
    emphasis: "counts.",
    description: "Give teams a quick way to clock in and managers a reliable attendance record for every shift.",
    link: "Explore biometric attendance",
    href: "#workforce-management",
    image: attendanceImage,
    video: "/videos/hero-biometric.mp4",
    alt: "An employee clocking in at a wall-mounted biometric reader",
    crop: "object-[center_48%]",
  },
];

const imageArrow = "grid size-10 cursor-pointer place-items-center rounded-full border border-white/55 bg-night/32 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

type Direction = "forward" | "backward";
type SlideRequest = { index: number; direction: Direction };
type SlideState = {
  index: number;
  previous: number | null;
  direction: Direction | "opening";
  queued: SlideRequest | null;
};

function changeSlide(current: SlideState, next: SlideRequest, animate: boolean): SlideState {
  if (next.index === current.index) return current.queued ? { ...current, queued: null } : current;
  if (animate && current.previous !== null) return { ...current, queued: next };

  return { index: next.index, previous: animate ? current.index : null, direction: next.direction, queued: null };
}

function offsetSlide(current: SlideState, amount: number, animate: boolean) {
  const base = current.queued?.index ?? current.index;
  const index = (base + amount + scenes.length) % scenes.length;
  return changeSlide(current, { index, direction: amount > 0 ? "forward" : "backward" }, animate);
}

function copyLayer(index: number, slide: SlideState, entrance: string, inView: boolean) {
  if (index === slide.index) return inView ? entrance : "";
  if (index === slide.previous) return "motion-safe:animate-hero-copy-out motion-reduce:invisible";
  return "invisible";
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function HeroVideo({ src, active, inView, playing, preload, crop }: {
  src: string;
  active: boolean;
  inView: boolean;
  playing: boolean;
  preload: boolean;
  crop: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (element && active && inView && element.readyState > 0) element.currentTime = 0;
  }, [active, inView]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    if (playing) {
      let cancelled = false;
      void element.play().catch(() => {
        if (!cancelled) setReady(false);
      });
      return () => { cancelled = true; };
    } else {
      element.pause();
    }
  }, [playing]);

  return (
    <video
      ref={video}
      src={src}
      muted
      playsInline
      loop
      preload={preload ? "auto" : "metadata"}
      aria-hidden="true"
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
      className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-400 motion-reduce:transition-none ${crop} ${ready ? "opacity-100" : "opacity-0"} ${active && inView ? "motion-safe:animate-hero-settle" : ""}`}
    />
  );
}

export function HomeHero() {
  const [slide, setSlide] = useState<SlideState>({ index: 0, previous: null, direction: "opening", queued: null });
  const [requestedPlayback, setRequestedPlayback] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const playbackButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => false);
  const pageVisible = useSyncExternalStore(subscribeToVisibility, () => !document.hidden, () => true);
  const autoplay = requestedPlayback ?? !reducedMotion;
  const videoPlaying = autoplay && pageVisible && inView;
  const playing = videoPlaying && !hovering;
  const selected = scenes[slide.index];

  useEffect(() => {
    const element = hero.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        setInView(false);
        setHovering(false);
        setSlide((current) => ({ ...current, direction: "opening", previous: null, queued: null }));
      } else if (entry.intersectionRatio >= 0.12) {
        setInView(true);
      }
    }, { threshold: [0, 0.12] });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setSlide((current) => offsetSlide(current, 1, !reducedMotion));
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, slide.index]);

  useEffect(() => {
    if (slide.previous === null) return;
    const timer = window.setTimeout(() => {
      setSlide((current) => {
        const settled = { ...current, previous: null, queued: null };
        return current.queued ? changeSlide(settled, current.queued, !reducedMotion) : settled;
      });
    }, reducedMotion ? 0 : imageTransitionDuration);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, slide.index, slide.previous]);

  function select(index: number) {
    setSlide((current) => changeSlide(current, { index, direction: index > current.index ? "forward" : "backward" }, !reducedMotion));
  }

  function step(direction: number) {
    setSlide((current) => offsetSlide(current, direction, !reducedMotion));
  }

  return (
    <section
      ref={hero}
      aria-labelledby="hero-title"
      className="bg-[#f6f7f3] md:landscape:h-[min(calc(100svh_-_var(--site-header-height)),59rem)]"
      onFocusCapture={(event) => {
        if (event.target !== playbackButton.current && event.target.matches(":focus-visible")) setRequestedPlayback(false);
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col px-5 sm:px-8 lg:px-10">
        <div className="grid shrink-0 items-end gap-3 pt-8 pb-5 sm:gap-4 sm:pt-10 sm:pb-7 md:grid-cols-[minmax(0,1fr)_minmax(12rem,.33fr)] md:gap-6 md:landscape:pt-[clamp(1rem,3.15svh,2.25rem)] md:landscape:pb-[clamp(.8rem,2.6svh,1.8rem)] lg:gap-8">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[.15em] text-forest uppercase sm:text-[11px] sm:tracking-[.18em]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#078876]" />
              <span className="grid overflow-hidden">
                {scenes.map(({ name, eyebrow }, index) => (
                  <span key={name} aria-hidden={index !== slide.index} className={`col-start-1 row-start-1 ${copyLayer(index, slide, "motion-safe:animate-hero-detail motion-safe:[animation-delay:190ms]", inView)}`}>
                    {eyebrow}
                  </span>
                ))}
              </span>
            </p>
            <h1 id="hero-title" aria-label={`${selected.headline} ${selected.emphasis}`} className="mt-3 grid text-[clamp(2.6rem,8.7vw,5.5rem)] leading-[1.04] font-semibold tracking-[-.035em] text-ink sm:mt-4 md:text-[clamp(2.75rem,6.6vw,6rem)] md:landscape:text-[clamp(2.5rem,min(6.6vw,12.5svh),6rem)]">
              {scenes.map(({ name, headline, emphasis }, index) => (
                <span key={name} aria-hidden={index !== slide.index} className="col-start-1 row-start-1">
                  <span className="-mx-[.075em] -my-[.15em] block w-fit overflow-hidden px-[.075em] py-[.15em] align-top sm:inline-block">
                    <span className={`block ${copyLayer(index, slide, "motion-safe:animate-hero-title motion-safe:[animation-delay:215ms]", inView)}`}>{headline}</span>
                  </span>{" "}
                  <span className="-mx-[.075em] -my-[.15em] block w-fit overflow-hidden px-[.075em] py-[.15em] align-top text-forest sm:inline-block">
                    <span className={`block ${copyLayer(index, slide, "motion-safe:animate-hero-title motion-safe:[animation-delay:280ms]", inView)}`}>{emphasis}</span>
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="grid max-w-[360px] overflow-hidden text-sm leading-[1.55] text-[#4a5b53] sm:text-[15px] md:pb-1">
            {scenes.map(({ name, description }, index) => (
              <p key={name} aria-hidden={index !== slide.index} className={`col-start-1 row-start-1 ${copyLayer(index, slide, "motion-safe:animate-hero-detail motion-safe:[animation-delay:330ms]", inView)}`}>
                {description}
              </p>
            ))}
          </div>
        </div>

        <div
          className="relative isolate h-[clamp(300px,86vw,440px)] shrink-0 overflow-hidden rounded-lg bg-deep sm:h-[clamp(400px,51vw,550px)] md:landscape:h-auto md:landscape:min-h-0 md:landscape:flex-1"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovering(true);
          }}
          onPointerLeave={() => setHovering(false)}
        >
          {scenes.map(({ name, image, video, alt, crop }, index) => {
            const active = index === slide.index;
            const previous = index === slide.previous;
            return (
              <div
                key={name}
                aria-hidden={!active}
                className={`absolute inset-0 ${active ? `z-10 ${inView ? photoEntrance[slide.direction] : ""}` : previous ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  placeholder="blur"
                  preload={index === 0}
                  fetchPriority={index === 0 ? undefined : "low"}
                  sizes="(max-width: 639px) 780px, (max-width: 1023px) 1000px, 1200px"
                  className={`object-cover ${crop} ${active && inView ? "motion-safe:animate-hero-settle" : ""}`}
                />
                <HeroVideo
                  src={video}
                  active={active}
                  inView={inView}
                  playing={videoPlaying && (active || previous)}
                  preload={inView && autoplay && (active || index === (slide.index + 1) % scenes.length)}
                  crop={crop}
                />
              </div>
            );
          })}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-29 bg-linear-to-t from-night/70 to-transparent sm:h-35" />
          <div className="absolute inset-x-4 bottom-4 z-30 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
            <div className="grid min-w-0 justify-items-start">
              {scenes.map(({ name, link, href }, index) => (
                <a
                  key={name}
                  href={href}
                  aria-hidden={index !== slide.index}
                  tabIndex={index === slide.index ? undefined : -1}
                  className={`group col-start-1 row-start-1 inline-flex min-h-10 items-center gap-3 rounded-full border border-white/60 bg-night/45 py-1.5 pr-1.5 pl-3.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-night/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:pl-4 sm:text-sm ${index === slide.index ? "relative z-10" : "pointer-events-none"} ${copyLayer(index, slide, "motion-safe:animate-hero-detail motion-safe:[animation-delay:400ms]", inView)}`}
                >
                  {link}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-night sm:size-8">
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" strokeWidth={1.75} />
                  </span>
                </a>
              ))}
            </div>
            <div className="hidden gap-2 sm:flex">
              <button type="button" aria-label="Previous slide" onClick={() => step(-1)} className={imageArrow}>
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button type="button" aria-label="Next slide" onClick={() => step(1)} className={imageArrow}>
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className={`flex shrink-0 items-center gap-3 py-2.5 sm:gap-5 sm:py-3 md:landscape:py-[clamp(.4rem,1.45svh,1rem)] ${inView ? "motion-safe:animate-hero-detail motion-safe:[animation-delay:330ms]" : ""}`}>
          <div aria-label="Featured systems" role="group" className="grid min-w-0 flex-1 grid-cols-3 gap-2 sm:gap-5">
            {scenes.map(({ name }, index) => {
              const active = index === slide.index;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => select(index)}
                  className={`group relative flex min-h-11 cursor-pointer items-center pt-1.5 text-left text-[11px] leading-tight font-medium transition-colors focus-visible:outline-offset-2 sm:text-[13px] ${active ? "text-forest" : "text-[#4a5b53] hover:text-forest"}`}
                >
                  <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 overflow-hidden ${active ? "bg-forest/30" : "bg-[#d4ddd6] group-hover:bg-forest/45"}`}>
                    {active && (
                      <span className={`block h-full origin-left bg-forest ${playing ? "motion-safe:animate-hero-progress" : ""}`} />
                    )}
                  </span>
                  {name}
                </button>
              );
            })}
          </div>
          <button
            ref={playbackButton}
            type="button"
            onClick={() => setRequestedPlayback(!autoplay)}
            aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-forest/35 text-forest transition-colors hover:bg-forest hover:text-white focus-visible:outline-offset-2 sm:size-10"
          >
            {autoplay ? <Pause aria-hidden="true" className="size-3.5" fill="currentColor" /> : <Play aria-hidden="true" className="ml-0.5 size-3.5" fill="currentColor" />}
          </button>
        </div>
      </div>
    </section>
  );
}
