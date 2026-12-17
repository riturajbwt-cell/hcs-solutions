"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MobileNavigation } from "./mobile-navigation";
import { QuoteDialog, quoteDialogId } from "./quote-dialog";
import { aboutLinks, productGroups, solutions } from "./site-content";

const dropdowns = {
  about: { label: "About Us", links: aboutLinks },
  products: { label: "Products", links: productGroups },
  solutions: { label: "Solutions", links: solutions },
};

type MenuName = keyof typeof dropdowns;
const menuNames: MenuName[] = ["about", "products", "solutions"];
const navLink = "flex h-full items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-forest focus-visible:outline-offset-4";
const dropdownLink = "block rounded-sm px-2.5 py-2 text-sm leading-5 text-[#4a5b53] transition-colors hover:bg-[#eef3ee] hover:text-forest focus-visible:bg-[#eef3ee]";

function DropdownLinks({ name, close }: { name: MenuName; close: () => void }) {
  if (name === "products") {
    return (
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr_1fr_1fr] lg:gap-8 xl:gap-12">
        {productGroups.map((group) => (
          <div key={group.id} className="border-t border-[#d4ddd6] pt-3 lg:pt-4">
            <a href={`#${group.id}`} onClick={close} className="mb-2 inline-flex items-center gap-1.5 px-2.5 text-sm font-semibold text-ink hover:text-forest">
              {group.name} <ArrowUpRight aria-hidden="true" className="size-3.5 text-forest" />
            </a>
            <ul>
              {group.items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={close} className={dropdownLink}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className={name === "solutions" ? "grid gap-x-8 lg:grid-cols-2" : ""}>
      {dropdowns[name].links.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} onClick={close} className={dropdownLink}>{item.name}</a>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader() {
  const [desktopMenu, setDesktopMenu] = useState<MenuName | null>(null);
  const header = useRef<HTMLElement>(null);
  const quoteDialog = useRef<HTMLDialogElement>(null);
  const hoverClose = useRef<number | undefined>(undefined);

  function close() {
    window.clearTimeout(hoverClose.current);
    setDesktopMenu(null);
  }

  function openQuote() {
    close();
    if (quoteDialog.current && !quoteDialog.current.open) quoteDialog.current.showModal();
  }

  useEffect(() => {
    if (!desktopMenu) return;

    const wideScreen = window.matchMedia("(min-width: 64rem)");

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      document.getElementById(`nav-${desktopMenu}`)?.focus();
      close();
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    wideScreen.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
      wideScreen.removeEventListener("change", close);
    };
  }, [desktopMenu]);

  useEffect(() => () => window.clearTimeout(hoverClose.current), []);

  return (
    <header
      ref={header}
      className="sticky top-0 z-40 h-(--site-header-height) border-b border-[#e0e6dd] bg-white"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link href="/" onClick={close} className="w-fit shrink-0">
          <Image
            src="/logo.png"
            alt="HCS Solutions home"
            width={1930}
            height={815}
            sizes="(min-width: 1024px) 136px, (min-width: 370px) 116px, 100px"
            className="h-auto w-[100px] mix-blend-multiply min-[370px]:w-[116px] lg:w-[136px]"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden h-full items-center gap-6 lg:flex xl:gap-8">
          <Link href="/" aria-current="page" onClick={close} className={`${navLink} relative text-forest after:absolute after:inset-x-0 after:bottom-[19px] after:h-px after:bg-forest/55`}>
            Home
          </Link>
          {menuNames.map((name) => {
            const { label } = dropdowns[name];
            const expanded = desktopMenu === name;

            return (
              <div
                key={name}
                className={`flex h-full items-center ${name === "products" ? "" : "relative"}`}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  window.clearTimeout(hoverClose.current);
                  setDesktopMenu(name);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "mouse") return;
                  window.clearTimeout(hoverClose.current);
                  hoverClose.current = window.setTimeout(() => {
                    setDesktopMenu((current) => current === name ? null : current);
                  }, 150);
                }}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setDesktopMenu((current) => current === name ? null : current);
                  }
                }}
              >
                <button
                  id={`nav-${name}`}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`dropdown-${name}`}
                  onClick={(event) => {
                    const pointer = event.nativeEvent;
                    const mouse = pointer instanceof PointerEvent && pointer.pointerType === "mouse";
                    setDesktopMenu(!mouse && expanded ? null : name);
                  }}
                  className={`${navLink} cursor-pointer ${expanded ? "text-forest" : ""}`}
                >
                  {label}
                  <ChevronDown aria-hidden="true" className={`size-3 text-forest/75 transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`} strokeWidth={1.75} />
                </button>
                <div
                  id={`dropdown-${name}`}
                  hidden={!expanded}
                  className={`absolute top-full max-h-[calc(100dvh_-_var(--site-header-height))] overflow-y-auto rounded-b-lg border border-[#dce4da] bg-white shadow-[0_22px_42px_-21px_#152c2540] motion-safe:animate-fade ${name === "about" ? "-left-4 w-[225px] p-3" : name === "products" ? "inset-x-10 px-6 py-7 xl:px-9" : "-left-4 w-[530px] p-4 lg:-left-28 xl:-left-20"}`}
                >
                  <DropdownLinks name={name} close={close} />
                </div>
              </div>
            );
          })}
          <a href="#blogs" onClick={close} className={navLink}>Blogs</a>
          <a href="#contact" onClick={close} className={navLink}>Contact Us</a>
        </nav>

        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <button type="button" aria-haspopup="dialog" aria-controls={quoteDialogId} onClick={openQuote} className="group/quote relative isolate inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-forest/20 bg-forest py-1.5 pr-1.5 pl-3.5 text-xs font-semibold whitespace-nowrap text-white shadow-[0_4px_12px_-4px_#184a415c] transition-[background-color,color,box-shadow,scale] duration-250 hover:bg-[#d6eee2] hover:text-forest hover:shadow-[0_5px_16px_-4px_#184a4170] focus-visible:bg-[#d6eee2] focus-visible:text-forest focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-jade active:bg-[#a9dfc9] active:text-forest motion-safe:active:scale-[.96] motion-reduce:transition-none sm:gap-3 sm:pl-4 lg:min-h-11 lg:text-[13px]">
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-2/3 -z-10 w-1/2 -skew-x-18 bg-linear-to-r from-transparent via-white/75 to-transparent motion-safe:transition-transform motion-safe:duration-550 motion-safe:group-hover/quote:translate-x-[350%]" />
            Get a quote
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/15 text-[#e4f7ef] transition-colors group-hover/quote:bg-forest group-hover/quote:text-white group-focus-visible/quote:bg-forest group-focus-visible/quote:text-white group-active/quote:bg-forest group-active/quote:text-white lg:size-7">
              <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform motion-safe:group-hover/quote:translate-x-px motion-safe:group-hover/quote:-translate-y-px lg:size-4" strokeWidth={1.75} />
            </span>
          </button>
          <MobileNavigation onQuote={openQuote} />
        </div>
      </div>
      <QuoteDialog dialogRef={quoteDialog} />
    </header>
  );
}
