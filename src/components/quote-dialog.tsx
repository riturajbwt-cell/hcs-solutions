"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, Copy, Mail, Phone, X } from "lucide-react";
import { useState, type FormEvent, type Ref } from "react";
import technicianImage from "../../public/images/access-technician.webp";
import { contact, productGroups, solutions } from "./site-content";

export const quoteDialogId = "quote-dialog";

const field = "w-full min-w-0 rounded-lg border border-[#cddbd2] bg-white px-3 py-2.5 text-base leading-6 text-ink outline-none transition-[border-color,box-shadow] placeholder:text-[#60756b] hover:border-[#91ac9e] focus:border-jade focus:ring-3 focus:ring-jade/15";
const label = "grid min-w-0 content-start gap-1.5 text-[13px] font-semibold text-ink";
const optional = "ml-1 font-normal text-muted";
const allProducts = productGroups.flatMap(({ items }) => items);

function createEnquiry(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const service = solutions.find(({ id }) => id === value("service"))?.name ?? "Please help me choose";
  const product = allProducts.find(({ id }) => id === value("product"))?.name ?? "Please recommend a product";

  const message = [
    "Hi HCS Solutions,",
    "",
    "I’d like a quote for the following project.",
    "",
    `Name: ${value("name")}`,
    `Email: ${value("email")}`,
    ...(value("phone") ? [`Phone: ${value("phone")}`] : []),
    ...(value("location") ? [`Site location: ${value("location")}`] : []),
    `Service: ${service}`,
    `Product: ${product}`,
    ...(value("details") ? ["", "Project details", value("details")] : []),
  ].join("\r\n");

  return {
    message,
    href: `${contact.emailHref}?subject=${encodeURIComponent("Quote request | HCS Solutions")}&body=${encodeURIComponent(message)}`,
  };
}

export function QuoteDialog({ dialogRef }: { dialogRef: Ref<HTMLDialogElement> }) {
  const [draft, setDraft] = useState<ReturnType<typeof createEnquiry> | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = createEnquiry(event.currentTarget);
    setDraft(enquiry);
    setCopyStatus("");
    window.location.assign(enquiry.href);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.message);
      setCopyStatus(`Enquiry copied. Send it to ${contact.email}.`);
    } catch {
      setCopyStatus("Copy was unavailable. Use the email draft link to open the enquiry again.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id={quoteDialogId}
      aria-labelledby="quote-title"
      onClick={(event) => {
        const dialog = event.currentTarget;
        if (event.target === dialog) dialog.close();
      }}
      className="fixed inset-x-0 top-auto bottom-0 m-0 h-fit max-h-[94dvh] w-full max-w-none translate-y-4 overflow-hidden rounded-t-[1.35rem] bg-[#f7f8f3] p-0 text-ink opacity-0 shadow-[0_24px_80px_-18px_#09191d99] transition-[display,overlay,opacity,translate] transition-discrete duration-300 open:translate-y-0 open:opacity-100 backdrop:bg-night/55 backdrop:opacity-0 backdrop:backdrop-blur-[3px] backdrop:transition-[display,overlay,opacity] backdrop:transition-discrete backdrop:duration-300 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none sm:inset-0 sm:m-auto sm:w-[calc(100%_-_2rem)] sm:max-w-[55rem] sm:rounded-[1.35rem] starting:open:translate-y-4 starting:open:opacity-0 starting:open:backdrop:opacity-0"
    >
      <form method="dialog" className="absolute top-3 right-3 z-20 sm:top-4 sm:right-4">
        <button type="submit" aria-label="Close quote form" autoFocus className="grid size-11 cursor-pointer place-items-center rounded-full border border-forest/20 bg-[#f7f8f3] text-forest shadow-sm transition-colors hover:bg-[#e6eee6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade">
          <X aria-hidden="true" className="size-5" strokeWidth={1.65} />
        </button>
      </form>

      <div className="grid max-h-[94dvh] overflow-y-auto overscroll-contain md:grid-cols-[minmax(0,.77fr)_minmax(0,1.53fr)]">
        <div className="relative isolate flex min-w-0 flex-col overflow-hidden bg-[#143630] bg-[radial-gradient(ellipse_at_12%_0%,#2b6050_0%,transparent_72%)] px-5 pt-7 pb-6 text-white sm:px-7 md:justify-between md:px-8 md:py-9">
          <Image src={technicianImage} alt="" fill sizes="300px" placeholder="blur" className="-z-10 hidden object-cover object-[58%_center] md:block" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-linear-to-b from-[#0d302a] via-[#102f29]/70 to-[#071d19]/60 md:block" />

          <div className="pr-10 md:pr-0">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold tracking-[.16em] text-[#c3e9da] uppercase before:h-px before:w-5 before:bg-current md:mb-5">Project enquiry</p>
            <h2 id="quote-title" className="text-[clamp(1.95rem,5.1vw,3.05rem)] leading-[1.02] font-medium tracking-[-.05em] text-balance">Let’s talk about your project.</h2>
            <p className="mt-3 max-w-[320px] text-sm leading-5.5 text-[#e3f1e9] md:mt-4 md:max-w-[220px]">Tell us what you need and we’ll help you choose the right setup.</p>
          </div>

          <a href={contact.phoneHref} className="mt-8 hidden w-fit items-center gap-2.5 rounded-sm text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:inline-flex">
            <span className="grid size-9 place-items-center rounded-full border border-white/45 bg-night/35"><Phone aria-hidden="true" className="size-4" strokeWidth={1.65} /></span>
            {contact.phone}
          </a>
        </div>

        <form onSubmit={prepareDraft} onChange={() => { if (draft) { setDraft(null); setCopyStatus(""); } }} className="min-w-0 px-5 pt-6 pb-[calc(1.4rem+env(safe-area-inset-bottom))] sm:px-7 md:px-8 md:pt-8 md:pb-8">
          <p className="mb-4 text-[13px] text-muted md:pr-11">Fields marked <span aria-hidden="true">*</span> are required.</p>
          <div className="grid gap-x-4 gap-y-3.5 min-[560px]:grid-cols-2">
            <label className={label}>
              <span>Full name <span aria-hidden="true" className="text-jade">*</span></span>
              <input type="text" name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} placeholder="Your name" className={field} />
            </label>
            <label className={label}>
              <span>Email address <span aria-hidden="true" className="text-jade">*</span></span>
              <input type="email" name="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" className={field} />
            </label>
            <label className={label}>
              <span>Phone <span className={optional}>Optional</span></span>
              <input type="tel" name="phone" autoComplete="tel" maxLength={35} placeholder="Your phone number" className={field} />
            </label>
            <label className={label}>
              <span>Site location <span className={optional}>Optional</span></span>
              <input type="text" name="location" maxLength={120} placeholder="City or neighbourhood" className={field} />
            </label>
            <label className={label}>
              <span>Service <span aria-hidden="true" className="text-jade">*</span></span>
              <span className="relative min-w-0">
                <select name="service" required defaultValue="" className={`${field} cursor-pointer appearance-none pr-9 invalid:text-[#60756b]`}>
                  <option value="" disabled>Select a service</option>
                  {solutions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                  <option value="unsure">Help me choose</option>
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-forest" strokeWidth={1.65} />
              </span>
            </label>
            <label className={label}>
              <span>Product <span className={optional}>Optional</span></span>
              <span className="relative min-w-0">
                <select name="product" defaultValue="" className={`${field} cursor-pointer appearance-none pr-9`}>
                  <option value="">Recommend a product</option>
                  {productGroups.map(({ id, name, items }) => (
                    <optgroup key={id} label={name}>
                      {items.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-forest" strokeWidth={1.65} />
              </span>
            </label>
            <label className={`${label} min-[560px]:col-span-2`}>
              <span>Project details <span className={optional}>Optional</span></span>
              <textarea name="details" rows={3} maxLength={700} placeholder="What are you looking to install or upgrade?" className={`${field} min-h-20 resize-y`} />
            </label>
          </div>

          <div className="mt-5 border-t border-forest/15 pt-4">
            <button type="submit" className="group inline-flex min-h-12 min-w-32 cursor-pointer items-center justify-between gap-3 rounded-full bg-forest py-1.5 pr-1.5 pl-4 text-sm font-semibold text-white transition-colors hover:bg-[#286258] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-jade">
              Submit
              <span className="grid size-9 place-items-center rounded-full bg-white text-forest">
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" strokeWidth={1.65} />
              </span>
            </button>
          </div>

          {draft && (
            <div className="mt-4 rounded-lg border border-forest/15 bg-[#e8f0e7] px-3 py-2.5 text-[13px] text-forest">
              <p role="status">{copyStatus || "Your enquiry is ready to send."}</p>
              <div className="mt-1 flex flex-wrap gap-x-4">
                <a href={draft.href} className="inline-flex min-h-9 items-center gap-1.5 font-semibold underline-offset-4 hover:underline"><Mail aria-hidden="true" className="size-3.5" /> Open email again</a>
                <button type="button" onClick={copyDraft} className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 font-semibold underline-offset-4 hover:underline"><Copy aria-hidden="true" className="size-3.5" /> Copy enquiry</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </dialog>
  );
}
