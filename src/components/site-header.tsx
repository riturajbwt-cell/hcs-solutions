"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { aboutLinks, contact, productGroups, solutions } from "./site-content";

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
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuName | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const hoverClose = useRef<number | undefined>(undefined);

  function close() {
    window.clearTimeout(hoverClose.current);
    setDesktopMenu(null);
    setMobileMenu(false);
    setMobileGroup(null);
  }

  useEffect(() => {
    if (!desktopMenu && !mobileMenu) return;

    const wideScreen = window.matchMedia("(min-width: 64rem)");

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (wideScreen.matches && desktopMenu) {
        document.getElementById(`nav-${desktopMenu}`)?.focus();
      } else {
        mobileTrigger.current?.focus();
      }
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
  }, [desktopMenu, mobileMenu]);

  useEffect(() => () => window.clearTimeout(hoverClose.current), []);

  return (
    <header
      ref={header}
      className="sticky top-0 z-40 h-(--site-header-height) border-b border-[#e0e6dd] bg-white"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <Link href="/" onClick={close} className="w-fit shrink-0">
          <Image
            src="/logo.png"
            alt="HCS Solutions home"
            width={1930}
            height={815}
            sizes="(min-width: 1024px) 136px, 116px"
            className="h-auto w-[116px] mix-blend-multiply lg:w-[136px]"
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
          <a href="#contact" onClick={close} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2.5 rounded-full bg-forest px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#286258] sm:gap-4 sm:px-4.5 lg:min-h-10.5 lg:text-[13px]">
            Get a quote <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#c2efe1] sm:size-4" strokeWidth={1.65} />
          </a>
          <button
            ref={mobileTrigger}
            type="button"
            aria-expanded={mobileMenu}
            aria-controls="mobile-navigation"
            aria-label={mobileMenu ? "Close navigation" : "Open navigation"}
            onClick={() => {
              if (mobileMenu) close();
              else setMobileMenu(true);
            }}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#dce4da] text-forest hover:bg-paper lg:hidden"
          >
            {mobileMenu ? <X aria-hidden="true" className="size-5" strokeWidth={1.65} /> : <Menu aria-hidden="true" className="size-5" strokeWidth={1.65} />}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!mobileMenu}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh_-_var(--site-header-height))] overflow-y-auto overscroll-contain border-t border-[#dce4da] bg-white px-5 pt-2 pb-5 shadow-[0_16px_32px_-16px_#17252333] sm:px-8 lg:hidden"
        >
          <Link href="/" aria-current="page" onClick={close} className="block border-b border-[#e5e3da] py-3.5 text-lg font-medium tracking-tight text-forest">Home</Link>
          {menuNames.map((name) => {
            const { label } = dropdowns[name];
            const expanded = mobileGroup === name;
            return (
              <div key={name} className="border-b border-[#e5e3da]">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`mobile-${name}`}
                  onClick={() => setMobileGroup(expanded ? null : name)}
                  className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-lg font-medium tracking-tight"
                >
                  {label}
                  <ChevronDown aria-hidden="true" className={`size-4 text-forest ${expanded ? "rotate-180" : ""}`} strokeWidth={1.65} />
                </button>
                <div id={`mobile-${name}`} hidden={!expanded} className="pb-4 pl-2">
                  <DropdownLinks name={name} close={close} />
                </div>
              </div>
            );
          })}
          <a href="#blogs" onClick={close} className="block border-b border-[#e5e3da] py-3.5 text-lg font-medium tracking-tight">Blogs</a>
          <a href="#contact" onClick={close} className="block border-b border-[#e5e3da] py-3.5 text-lg font-medium tracking-tight">Contact Us</a>
          <a href={contact.phoneHref} className="mt-4 inline-flex min-h-9 items-center gap-2 text-sm font-medium text-forest">
            <Phone aria-hidden="true" className="size-4" strokeWidth={1.65} /> {contact.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
