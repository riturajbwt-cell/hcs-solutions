import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import entranceImage from "../../public/images/contact-entrance.webp";
import { SectionEntrance } from "./section-entrance";
import { contact, officeLocations } from "./site-content";

export function HomeContact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 border-t border-forest/15 bg-[#e3eee5] text-ink">
      <SectionEntrance className="mx-auto grid max-w-7xl items-stretch gap-9 px-5 pt-13 pb-14 sm:gap-11 sm:px-8 sm:py-18 lg:grid-cols-[1fr_1.04fr] lg:gap-10 lg:px-10 lg:py-20 xl:gap-14">
        <div className="flex min-w-0 flex-col justify-center lg:py-3">
          <div data-reveal="copy" className="section-reveal">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold tracking-[.18em] text-forest uppercase before:h-px before:w-6 before:bg-current sm:mb-5">
              Contact HCS
            </p>
            <h2 id="contact-heading" className="text-[clamp(2.75rem,5vw,4.65rem)] leading-[1.02] font-medium tracking-[-.055em]">
              Let’s talk about <span className="block text-forest">your site.</span>
            </h2>
          </div>

          <div data-reveal="copy" className="section-reveal mt-4 max-w-[405px] sm:mt-5 lg:[--reveal-delay:95ms]">
            <p className="text-[15px] leading-relaxed text-[#405d54] sm:text-[17px]">
              Tell us where you need better access and what you already have. We’ll help you work out what fits your site.
            </p>
          </div>

          <div data-reveal="copy" className="section-reveal mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 lg:[--reveal-delay:155ms]">
            <a href={contact.quoteHref} className="group inline-flex min-h-12 items-center gap-4 rounded-full bg-forest py-1.5 pr-1.5 pl-4.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f382e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:min-h-13 sm:pl-5">
              Email for a quote
              <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-forest sm:size-9">
                <ArrowUpRight className="size-[17px] transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" strokeWidth={1.7} />
              </span>
            </a>
            <a href={contact.phoneHref} aria-label={`Call HCS Solutions at ${contact.phone}`} className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
              <Phone aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.65} />
              {contact.phone}
            </a>
          </div>

          <div data-reveal="copy" className="section-reveal mt-8 max-w-[455px] border-t border-forest/22 pt-4 sm:mt-9 sm:pt-5 lg:[--reveal-delay:235ms]">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-forest">
              <MapPin aria-hidden="true" className="size-4" strokeWidth={1.65} /> Hyderabad offices
            </p>
            <ul className="ml-6 flex flex-wrap gap-x-5 gap-y-1">
              {officeLocations.map(({ area, mapHref }) => (
                <li key={area}>
                  <a href={mapHref} aria-label={`Directions to the ${area} office`} className="group inline-flex min-h-8 items-center gap-1 rounded-sm text-[13px] font-medium text-[#405d54] underline-offset-4 hover:text-forest hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
                    {area} <ArrowUpRight aria-hidden="true" className="size-3 transition-transform motion-safe:group-hover:translate-x-px motion-safe:group-hover:-translate-y-px" strokeWidth={1.65} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure data-reveal="photo" className="section-reveal relative isolate aspect-[1.24] min-h-[255px] sm:aspect-[1.65] lg:aspect-auto lg:min-h-[450px]">
          <div data-reveal-mask className="absolute inset-0 overflow-hidden rounded-lg bg-[#243c35]">
            <Image src={entranceImage} alt="Illustrative view of a contemporary commercial entrance with automatic glass doors at dusk" fill placeholder="blur" sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1279px) 47vw, 590px" className="object-cover object-[center_50%]" />
          </div>
        </figure>
      </SectionEntrance>
    </section>
  );
}
