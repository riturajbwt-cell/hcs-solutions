import Image from "next/image";
import { ArrowUpRight, Headset, Wrench } from "lucide-react";
import { SectionEntrance } from "./section-entrance";
import commissioningImage from "../../public/images/about-commissioning.webp";

export function HomeAbout() {
  return (
    <section
      id="company-profile"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-[#132b26] text-[#f6f7f1] [background-image:radial-gradient(ellipse_at_88%_0%,#24453c_0%,transparent_53%)]"
    >
      <SectionEntrance className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-19 lg:px-10 lg:py-23">
        <div className="grid items-end gap-5 sm:gap-7 lg:grid-cols-[1.28fr_1fr] lg:gap-15">
          <div data-reveal="copy" className="section-reveal">
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-semibold tracking-[.18em] text-[#bde7d8] uppercase before:h-px before:w-6 before:bg-current sm:mb-5 sm:text-[11px]">
              About HCS Solutions
            </p>
            <h2 id="about-heading" className="text-[clamp(3rem,7.2vw,6rem)] leading-[.94] font-medium tracking-[-.075em]">
              Good access
              <br />
              <span className="text-[#bde7d8]">starts on site.</span>
            </h2>
          </div>

          <div data-reveal="copy" className="section-reveal max-w-[440px] lg:pb-1 lg:[--reveal-delay:130ms]">
            <p className="text-[15px] leading-relaxed text-[#d0dfd8] sm:text-[17px]">
              We’re a Hyderabad team that designs, installs and supports access
              systems for offices, factories, hospitals and homes. We look at
              how people and vehicles move through your site, then help you
              choose the equipment that fits.
            </p>
            <a
              href="#contact"
              className="group mt-5 inline-flex min-h-10 items-center gap-3 text-sm font-medium text-[#e8faf2] hover:underline hover:underline-offset-4 sm:mt-6"
            >
              Talk to our team
              <span className="grid size-8 place-items-center rounded-full border border-[#bde7d8]/55 transition-colors group-hover:bg-[#bde7d8] group-hover:text-night">
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.6} />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-7 sm:mt-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-15">
          <figure data-reveal="photo" className="section-reveal relative isolate aspect-[1.22] sm:aspect-[1.65]">
            <div data-reveal-mask className="absolute inset-0 overflow-hidden rounded-lg bg-deep">
              <Image
                src={commissioningImage}
                alt="Illustrative scene of two engineers testing a door access reader before handover"
                fill
                placeholder="blur"
                sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1279px) 53vw, 635px"
                className="object-cover object-[53%_54%]"
              />
            </div>
          </figure>

          <div className="min-w-0">
            <div data-reveal="copy" className="section-reveal flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#bde7d8]/22 pb-5 sm:gap-x-6 sm:pb-7 lg:[--reveal-delay:100ms]">
              <p className="text-[clamp(3.7rem,7vw,5.95rem)] leading-[.83] font-medium tracking-[-.095em]">
                12<span className="ml-[.04em] text-[#bde7d8]">+</span>
              </p>
              <p className="max-w-[150px] text-sm leading-5 font-medium text-[#d0dfd8] sm:text-[15px]">
                Years in security and access systems
              </p>
            </div>

            <div id="our-expertise" data-reveal="copy" className="section-reveal flex scroll-mt-24 gap-3.5 border-b border-[#bde7d8]/22 py-4 sm:gap-4 sm:py-5 lg:[--reveal-delay:200ms]">
              <Wrench aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#bde7d8]" strokeWidth={1.55} />
              <div>
                <h3 className="text-[15px] font-semibold sm:text-base">One team through installation</h3>
                <p className="mt-1 max-w-[360px] text-sm leading-6 text-[#d0dfd8]">
                  From selecting equipment to fitting, testing and handing the system over.
                </p>
              </div>
            </div>

            <div id="why-choose-us" data-reveal="copy" className="section-reveal flex scroll-mt-24 gap-3.5 border-b border-[#bde7d8]/22 py-4 sm:gap-4 sm:py-5 lg:[--reveal-delay:290ms]">
              <Headset aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#bde7d8]" strokeWidth={1.55} />
              <div>
                <h3 className="text-[15px] font-semibold sm:text-base">Local support after handover</h3>
                <p className="mt-1 max-w-[360px] text-sm leading-6 text-[#d0dfd8]">
                  The Hyderabad team stays available for maintenance and day-to-day questions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionEntrance>
    </section>
  );
}
