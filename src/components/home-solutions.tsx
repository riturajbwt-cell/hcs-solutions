import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionEntrance } from "./section-entrance";
import { solutions } from "./site-content";

const portraitLayout = {
  column: "lg:col-span-5",
  photo: "lg:aspect-[1.45]",
  sizes: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, (max-width: 1279px) 40vw, 485px",
};

const landscapeLayout = {
  column: "lg:col-span-7",
  photo: "lg:aspect-[2.06]",
  sizes: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, (max-width: 1279px) 55vw, 680px",
};

const smallLayout = {
  column: "lg:col-span-4",
  photo: "lg:aspect-[1.57]",
  sizes: "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, (max-width: 1279px) 32vw, 380px",
};

const layouts = [
  portraitLayout,
  landscapeLayout,
  landscapeLayout,
  portraitLayout,
  smallLayout,
  smallLayout,
  smallLayout,
];

export function HomeSolutions() {
  return (
    <section id="solutions" aria-labelledby="solution-heading" className="scroll-mt-20 bg-white">
      <SectionEntrance className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-9 grid items-end gap-5 sm:mb-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,.65fr)] lg:gap-14">
          <div data-reveal="copy" className="section-reveal">
            <p className="mb-4 flex items-center gap-2.5 text-[10px] font-semibold tracking-[.18em] text-jade uppercase before:h-px before:w-6 before:bg-current sm:mb-5 sm:text-[11px]">
              Our solutions
            </p>
            <h2 id="solution-heading" className="text-[clamp(2.8rem,5.3vw,4.65rem)] leading-[.96] font-medium tracking-[-.072em] text-ink">
              Access for <span className="inline-block text-forest">every space.</span>
            </h2>
          </div>

          <p data-reveal="copy" className="section-reveal max-w-[355px] text-[15px] leading-relaxed text-muted sm:text-[17px] lg:pb-1 lg:[--reveal-delay:130ms]">
            From the first clock-in to the last vehicle out, explore access systems designed around how your site works.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-12 lg:gap-x-9 lg:gap-y-13">
          {solutions.map((solution, index) => {
            const layout = layouts[index] ?? smallLayout;
            const offset = index === 1 || index === 3;
            const last = index === solutions.length - 1;

            return (
              <article
                key={solution.id}
                id={solution.id}
                className={`group min-w-0 scroll-mt-24 ${layout.column} ${offset ? "lg:pt-8" : ""} ${last ? "sm:col-span-2" : ""}`}
              >
                <a
                  href={`#${solution.productId}`}
                  aria-label={`${solution.name}: ${solution.productLabel}`}
                  className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  <div
                    data-reveal="photo"
                    className={`section-reveal relative isolate aspect-[1.53] ${last ? "sm:aspect-[2.2]" : ""} ${layout.photo}`}
                  >
                    <div data-reveal-mask className="absolute inset-0 overflow-hidden rounded-lg bg-paper">
                      <Image
                        src={solution.image}
                        alt={solution.alt}
                        fill
                        sizes={last ? `(min-width: 640px) and (max-width: 1023px) 90vw, ${layout.sizes}` : layout.sizes}
                        className="object-cover transition-transform duration-900 ease-[cubic-bezier(.2,.65,.3,1)] group-hover:scale-[1.045] motion-reduce:transform-none"
                      />
                    </div>
                  </div>

                  <div data-reveal="copy" className="section-reveal mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 lg:[--reveal-delay:90ms]">
                    <div>
                      <h3 className="text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.14] font-semibold tracking-[-.045em] text-ink transition-colors duration-200 group-hover:text-jade group-target:text-jade">
                        {solution.name}
                      </h3>
                      <p className="mt-2 max-w-[520px] text-sm leading-6 text-muted">
                        {solution.description}
                      </p>
                    </div>

                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#b7cec7] text-forest transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-white group-focus-visible:bg-forest group-focus-visible:text-white sm:size-11">
                      <ArrowUpRight aria-hidden="true" className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" strokeWidth={1.65} />
                    </span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </SectionEntrance>
    </section>
  );
}
