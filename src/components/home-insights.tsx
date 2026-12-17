import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import attendanceCover from "../../public/images/insight-biometric.webp";
import gateCover from "../../public/images/insight-gates.webp";
import accessCover from "../../public/images/insight-access.webp";
import { SectionEntrance } from "./section-entrance";
import { articles } from "./site-content";

const [featured, ...related] = articles;
const relatedCovers = [gateCover, accessCover];
const arrow = "grid shrink-0 place-items-center rounded-full border transition-colors duration-300";

export function HomeInsights() {
  return (
    <section id="blogs" aria-labelledby="blog-heading" className="scroll-mt-20 bg-[#f7f7f2] text-ink">
      <SectionEntrance className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mb-8 grid items-end gap-4 border-b border-forest/20 pb-7 sm:mb-10 sm:pb-9 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div data-reveal="copy" className="section-reveal">
            <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold tracking-[.18em] text-jade uppercase before:h-px before:w-6 before:bg-current">
              From the blog
            </p>
            <h2 id="blog-heading" className="text-[clamp(2.75rem,5.3vw,4.65rem)] leading-[1.02] font-medium tracking-[-.055em]">
              Advice before <span className="inline-block text-forest">you buy.</span>
            </h2>
          </div>
          <div data-reveal="copy" className="section-reveal max-w-[365px] lg:pb-0.5 lg:[--reveal-delay:110ms]">
            <p className="text-[15px] leading-relaxed text-muted sm:text-[17px]">
              Practical guides for choosing an attendance system, upgrading a gate or making the most of your access controls.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.24fr_1fr] lg:gap-10 xl:gap-12">
          <article>
            <a href={featured.href} aria-labelledby="featured-article-title" className="group relative isolate grid min-h-[395px] items-end rounded-lg text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:min-h-[470px] lg:h-full lg:min-h-[410px]">
              <div data-reveal="photo" className="section-reveal absolute inset-0 -z-10 rounded-lg bg-[#233c32]">
                <div data-reveal-mask className="absolute inset-0 overflow-hidden rounded-lg bg-[#233c32]">
                  <Image src={attendanceCover} alt="" fill placeholder="blur" sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1279px) 51vw, 650px" className="object-cover object-[58%_center] transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-105" />
                </div>
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-lg bg-linear-to-t from-[#071b16] via-[#071b16]/35 to-transparent" />
              <div data-reveal="copy" className="section-reveal flex items-end justify-between gap-3 p-5 sm:gap-5 sm:p-8 sm:[--reveal-delay:145ms] lg:p-7 xl:p-8">
                <div>
                  <p className="mb-2 text-[10px] font-semibold tracking-[.15em] text-[#c3efe0] uppercase sm:mb-3 sm:text-[11px]">{featured.category}</p>
                  <h3 id="featured-article-title" className="max-w-[485px] text-[clamp(1.72rem,3.3vw,2.85rem)] leading-[1.07] font-medium tracking-[-.04em] text-balance">{featured.title}</h3>
                  <p className="mt-3 max-w-[370px] text-sm leading-6 text-[#e5f0ec] sm:text-[15px]">{featured.summary}</p>
                </div>
                <span aria-hidden="true" className={`${arrow} size-10 border-white/55 text-white group-hover:border-white group-hover:bg-white group-hover:text-forest group-focus-visible:bg-white group-focus-visible:text-forest sm:size-12`}>
                  <ArrowUpRight className="size-[19px] transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" strokeWidth={1.65} />
                </span>
              </div>
            </a>
          </article>

          <ul className="grid gap-5 lg:grid-rows-2 lg:gap-6">
            {related.map((article, index) => (
              <li key={article.href} className="border-b border-forest/20 pb-5 lg:pb-6">
                <article className="h-full">
                  <a href={article.href} aria-labelledby={`insight-title-${index}`} className="group grid h-full items-center gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest min-[350px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] sm:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] sm:gap-6 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-4 xl:gap-5">
                    <div data-reveal="photo" className="section-reveal relative isolate aspect-[1.6] min-[350px]:aspect-square sm:aspect-[1.45] lg:aspect-auto lg:min-h-[180px] lg:self-stretch xl:min-h-[208px]">
                      <div data-reveal-mask className="absolute inset-0 overflow-hidden rounded-lg bg-[#dce6dd]">
                        <Image src={relatedCovers[index]} alt="" fill placeholder="blur" sizes="(max-width: 349px) calc(100vw - 40px), (max-width: 639px) 43vw, (max-width: 1023px) 41vw, (max-width: 1279px) 22vw, 250px" className="object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-105" />
                      </div>
                    </div>
                    <div data-reveal="copy" className="section-reveal min-w-0 sm:[--reveal-delay:90ms]">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <p className="text-[10px] leading-snug font-semibold tracking-[.11em] text-jade uppercase">{article.category}</p>
                        <span aria-hidden="true" className={`${arrow} size-7 border-forest/30 text-forest group-hover:border-forest group-hover:bg-forest group-hover:text-white group-focus-visible:bg-forest group-focus-visible:text-white sm:size-8`}>
                          <ArrowUpRight className="size-3.5" strokeWidth={1.65} />
                        </span>
                      </div>
                      <h3 id={`insight-title-${index}`} className="text-[clamp(1rem,1.58vw,1.3rem)] leading-[1.2] font-semibold tracking-[-.025em] text-pretty transition-colors group-hover:text-jade">{article.title}</h3>
                      <p className="mt-2.5 hidden text-[13px] leading-[1.5] text-muted sm:block">{article.summary}</p>
                    </div>
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </SectionEntrance>
    </section>
  );
}
