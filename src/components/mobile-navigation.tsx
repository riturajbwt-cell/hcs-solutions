"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, ChevronRight, Fingerprint, Fence, House, Layers3, Menu, Phone, ScanLine, ShieldCheck, Warehouse, X, type LucideIcon } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { quoteDialogId } from "./quote-dialog";
import { aboutLinks, contact, productGroups, solutions } from "./site-content";

type ProductGroup = (typeof productGroups)[number];
type Screen = { kind: "main" | "about" | "products" | "solutions" } | { kind: "product"; group: ProductGroup };
type View = { screen: Screen; direction?: "forward" | "back" };

const initialView: View = { screen: { kind: "main" } };
const sectionNames = { main: "Menu", about: "About Us", products: "Products", solutions: "Solutions" };
const productIcons: Record<string, LucideIcon> = {
  "biometric-attendance": Fingerprint,
  "entrance-access-control": ScanLine,
  "gate-automation-systems": Fence,
  "shutter-garage-systems": Warehouse,
};

const row = "group/row flex min-h-14 w-full items-center gap-3 rounded-md px-2 py-2.5 text-left transition-colors hover:bg-[#edf2e9] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-jade sm:px-3";
const circularAction = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint";

function RowContent({ label, icon: Icon, nested }: { label: string; icon?: LucideIcon; nested?: boolean }) {
  return (
    <>
      {Icon && (
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6eee4] text-forest transition-colors group-hover/row:bg-[#dbeadd]">
          <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.65} />
        </span>
      )}
      <span className="min-w-0 flex-1">{label}</span>
      {nested ? (
        <ChevronRight aria-hidden="true" className="mr-0.5 size-[18px] shrink-0 text-forest/80 transition-transform motion-safe:group-hover/row:translate-x-0.5" strokeWidth={1.65} />
      ) : (
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-forest/75 transition-transform motion-safe:group-hover/row:translate-x-0.5 motion-safe:group-hover/row:-translate-y-0.5" strokeWidth={1.6} />
      )}
    </>
  );
}

export function MobileNavigation({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(initialView);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const list = useRef<HTMLElement>(null);
  const { screen, direction } = view;
  const screenName = screen.kind === "product" ? screen.group.name : sectionNames[screen.kind];
  const screenKey = screen.kind === "product" ? screen.group.id : screen.kind;
  const backTo = screen.kind === "product" ? "products" : "main";
  const pageAnimation = direction === "back" ? "motion-safe:animate-menu-page [--menu-offset:-16px]" : direction ? "motion-safe:animate-menu-page" : "";

  useEffect(() => {
    const wideScreen = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (wideScreen.matches) dialog.current?.close();
    };
    wideScreen.addEventListener("change", closeOnDesktop);
    return () => wideScreen.removeEventListener("change", closeOnDesktop);
  }, []);

  useLayoutEffect(() => {
    if (!dialog.current?.open) return;
    if (list.current) list.current.scrollTop = 0;
    if (view.direction) title.current?.focus({ preventScroll: true });
  }, [view]);

  function openDrawer() {
    if (!dialog.current || dialog.current.open) return;
    setView(initialView);
    dialog.current.showModal();
    setOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  }

  function closeDrawer() {
    dialog.current?.close();
  }

  function navigate(next: Screen, direction: "forward" | "back" = "forward") {
    setView({ screen: next, direction });
  }

  function submenu() {
    if (screen.kind === "products") {
      return productGroups.map((group) => (
        <li key={group.id}>
          <button type="button" className={`${row} cursor-pointer`} onClick={() => navigate({ kind: "product", group })}>
            <RowContent label={group.name} icon={productIcons[group.id]} nested />
          </button>
        </li>
      ));
    }

    const links = screen.kind === "product" ? screen.group.items : screen.kind === "about" ? aboutLinks : solutions;
    return (
      <>
        {screen.kind === "product" && (
          <li>
            <a href={`#${screen.group.id}`} className={`${row} my-2 bg-[#e8efe4] font-semibold text-forest`} onClick={closeDrawer}>
              <RowContent label="View category" />
            </a>
          </li>
        )}
        {links.map(({ id, name }) => (
          <li key={id}>
            <a href={`#${id}`} className={row} onClick={closeDrawer}>
              <RowContent label={name} />
            </a>
          </li>
        ))}
      </>
    );
  }

  return (
    <>
      <button type="button" aria-label="Open navigation" aria-expanded={open} aria-haspopup="dialog" aria-controls="mobile-navigation" onClick={openDrawer} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-forest/15 bg-paper text-forest transition-colors hover:border-forest/30 hover:bg-[#e5eee7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade lg:hidden">
        <Menu aria-hidden="true" className="size-[21px]" strokeWidth={1.6} />
      </button>

      <dialog
        ref={dialog}
        id="mobile-navigation"
        aria-labelledby="mobile-navigation-title"
        onClose={(event) => { if (!event.currentTarget.open) setOpen(false); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeDrawer(); }}
        className="group/drawer fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 opacity-0 transition-[display,overlay,opacity] transition-discrete duration-350 open:opacity-100 backdrop:bg-night/55 backdrop:opacity-0 backdrop:backdrop-blur-[3px] backdrop:transition-[display,overlay,opacity] backdrop:transition-discrete backdrop:duration-350 open:backdrop:opacity-100 motion-reduce:transition-none motion-reduce:backdrop:transition-none lg:hidden starting:open:opacity-0 starting:open:backdrop:opacity-0"
      >
        <div className="isolate ml-auto flex h-full w-[calc(100%_-_2rem)] max-w-[27rem] translate-x-full flex-col overflow-hidden rounded-l-[1.35rem] bg-[#f7f8f2] text-ink shadow-[-16px_0_65px_-16px_#09191d80] transition-transform duration-350 ease-[cubic-bezier(.22,1,.36,1)] group-open/drawer:translate-x-0 motion-reduce:transition-none starting:group-open/drawer:translate-x-full">
          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-[#8ec0a9]/45 bg-[#102d29] bg-[radial-gradient(ellipse_at_20%_0%,#386e59_0%,transparent_70%)] px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-4 text-white sm:px-7">
            <div className="flex h-11 w-fit items-center rounded-md bg-[#f7f8f2] px-2.5 ring-1 ring-white/35">
              <Image src="/logo.png" alt="HCS Solutions" width={1930} height={815} sizes="104px" className="h-auto w-[104px] mix-blend-multiply" />
            </div>
            <form method="dialog">
              <button ref={closeButton} type="submit" aria-label="Close navigation" className={`${circularAction} border border-white/30 bg-white/10 text-white hover:border-white/60 hover:bg-white/20`}>
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              </button>
            </form>
          </div>

          <nav ref={list} aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pt-3 pb-5 sm:px-7 sm:pt-4">
            <div key={screenKey} className={pageAnimation}>
              {screen.kind === "main" ? (
                <h2 ref={title} id="mobile-navigation-title" tabIndex={-1} className="sr-only">Menu</h2>
              ) : (
                <div className="mb-2 border-b border-forest/20 px-2 pb-4 sm:px-3 sm:pb-5">
                  <button type="button" onClick={() => navigate({ kind: backTo }, "back")} className="-ml-1 flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-sm px-1 text-sm font-medium text-jade transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade">
                    <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.65} /> {sectionNames[backTo]}
                  </button>
                  <h2 ref={title} id="mobile-navigation-title" tabIndex={-1} className="text-[clamp(1.65rem,6.5vw,2.3rem)] leading-[1.06] font-medium tracking-[-.045em] text-pretty text-forest focus:outline-none">{screenName}</h2>
                </div>
              )}
              <ul className={`divide-y divide-forest/12 ${screen.kind === "main" ? "text-[clamp(1.1rem,4.8vw,1.35rem)]" : "text-[15px]"} font-medium tracking-[-.025em]`}>
                {screen.kind === "main" ? (
                  <>
                    <li><Link href="/" onClick={closeDrawer} className={row}><RowContent label="Home" icon={House} /></Link></li>
                    <li><button type="button" onClick={() => navigate({ kind: "about" })} className={`${row} cursor-pointer`}><RowContent label="About Us" icon={ShieldCheck} nested /></button></li>
                    <li><button type="button" onClick={() => navigate({ kind: "products" })} className={`${row} cursor-pointer`}><RowContent label="Products" icon={Layers3} nested /></button></li>
                    <li><button type="button" onClick={() => navigate({ kind: "solutions" })} className={`${row} cursor-pointer`}><RowContent label="Solutions" icon={ScanLine} nested /></button></li>
                    <li><a href="#blogs" onClick={closeDrawer} className={row}><RowContent label="Blogs" icon={BookOpen} /></a></li>
                    <li><a href="#contact" onClick={closeDrawer} className={row}><RowContent label="Contact Us" icon={Phone} /></a></li>
                  </>
                ) : submenu()}
              </ul>
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 border-t border-forest/15 bg-[#edf2e8] px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-7">
            <button type="button" aria-haspopup="dialog" aria-controls={quoteDialogId} onClick={() => { closeDrawer(); onQuote(); }} className="group/quote flex min-h-12 flex-1 cursor-pointer items-center justify-between gap-2 rounded-full bg-forest py-1.5 pr-1.5 pl-4 text-sm font-semibold text-white shadow-[0_6px_15px_-8px_#184a4180] transition-colors hover:bg-[#286258] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">
              Get a quote
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-forest">
                <ArrowUpRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover/quote:translate-x-0.5 motion-safe:group-hover/quote:-translate-y-0.5" strokeWidth={1.65} />
              </span>
            </button>
            <a href={contact.phoneHref} aria-label={`Call HCS Solutions at ${contact.phone}`} onClick={closeDrawer} className="grid size-12 shrink-0 place-items-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">
              <Phone aria-hidden="true" className="size-[17px]" strokeWidth={1.65} />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
