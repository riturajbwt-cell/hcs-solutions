import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact, officeLocations, productGroups } from "./site-content";

const companyLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "#company-profile" },
  { name: "Solutions", href: "#solutions" },
  { name: "Blogs", href: "#blogs" },
  { name: "Contact Us", href: "#contact" },
];

const footerTitle = "mb-4 text-xs font-semibold tracking-[.15em] text-mint uppercase";
const footerLink = "transition-colors hover:text-white hover:underline hover:underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="bg-night text-[#baccc9]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.14fr_.65fr_1.05fr_1.3fr] lg:py-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block rounded-md bg-white px-2 py-1">
              <Image src="/logo.png" alt="HCS Solutions home" width={1930} height={815} sizes="133px" className="h-auto w-[133px]" />
            </Link>
            <p className="mt-5 max-w-[260px] text-sm leading-6">
              Access, attendance and automation systems supplied, installed and supported from Hyderabad.
            </p>
          </div>

          <nav aria-label="Company links">
            <h2 className={footerTitle}>Company</h2>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map(({ name, href }) => <li key={name}><Link href={href} className={footerLink}>{name}</Link></li>)}
            </ul>
          </nav>

          <nav aria-label="Product categories">
            <h2 className={footerTitle}>Products</h2>
            <ul className="space-y-2.5 text-sm">
              {productGroups.map(({ name, id }) => <li key={id}><a href={`#${id}`} className={footerLink}>{name}</a></li>)}
            </ul>
          </nav>

          <div>
            <h2 className={footerTitle}>Get in touch</h2>
            <address className="space-y-3 text-sm leading-6 not-italic">
              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />
                <div className="flex flex-col">
                  <a href={contact.phoneHref} className={footerLink}>{contact.phone}</a>
                  <a href={contact.alternatePhoneHref} className={footerLink}>{contact.alternatePhone}</a>
                </div>
              </div>
              <a href={contact.emailHref} className={`flex items-start gap-3 ${footerLink}`}>
                <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" /> {contact.email}
              </a>
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />
                <div className="space-y-2">
                  {officeLocations.map(({ area, address, mapHref }) => (
                    <a key={area} href={mapHref} className={`block ${footerLink}`}>
                      {address}
                      <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3 text-mint" />
                    </a>
                  ))}
                </div>
              </div>
            </address>
          </div>
        </div>

        <div className="border-t border-white/15 py-5 pr-14 text-xs sm:pr-0">
          <p>© HCS Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
