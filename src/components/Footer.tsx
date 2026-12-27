import { MapPin, Phone, Printer, Mail } from 'lucide-react';
import {
  FOOTER_USEFUL_LINKS,
  FOOTER_INDUSTRY_LINKS,
  SERVICES,
} from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#121212] text-white">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold tracking-[0.06em] text-white">
              USEFUL LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12px] text-white/75">
              {FOOTER_USEFUL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#c4fffc]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Industry */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold tracking-[0.06em] text-white">
              INDUSTRY
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12px] text-white/75">
              {FOOTER_INDUSTRY_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="#about"
                    className="transition-colors hover:text-[#c4fffc]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Solutions */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold tracking-[0.06em] text-white">
              OUR SOLUTIONS
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12px] text-white/75">
              {FOOTER_INDUSTRY_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="#divisions"
                    className="transition-colors hover:text-[#c4fffc]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] text-white">
              OUR SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12px] text-white/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#c4fffc]"
                  >
                    {service.title
                      .toLowerCase()
                      .replace(/\b\w/g, (ch) => ch.toUpperCase())}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold tracking-[0.06em] text-white">
              CONTACT US
            </h3>
            <ul className="mt-4 space-y-4 text-[12px] text-white/80">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.06em] text-white/60">
                    HEAD OFFICE
                  </span>
                  <span className="mt-0.5 block leading-relaxed">
                    302-304 Mahakant, Near Ellisbridge Railway Crossing, Ashram Road,
                    Ahmedabad-380006
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.06em] text-white/60">
                    CONTACT NO.
                  </span>
                  <a
                    href="tel:+919824548916"
                    className="mt-0.5 block tabular-nums transition-colors hover:text-[#c4fffc]"
                  >
                    +91 98245 48916
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <Printer className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.06em] text-white/60">
                    FAX
                  </span>
                  <span className="mt-0.5 block tabular-nums">+91 64329 48900</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.06em] text-white/60">
                    EMAIL ID
                  </span>
                  <a
                    href="mailto:info@siddhivinayakind80.com"
                    className="mt-0.5 block transition-colors hover:text-[#c4fffc]"
                  >
                    info@siddhivinayakind80.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-4 px-4 py-5 text-[11px] text-white/65 sm:flex-row sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
            <span>©2026 Siddhivinayak Enterprise</span>
            <span aria-hidden="true">|</span>
            <a href="#contact" className="hover:text-white">
              Imprint
            </a>
            <span aria-hidden="true">|</span>
            <a href="#contact" className="hover:text-white">
              Privacy Policy
            </a>
            <span aria-hidden="true">|</span>
            <a href="#contact" className="hover:text-white">
              Disclaimer
            </a>
            <span aria-hidden="true">|</span>
            <a href="#contact" className="hover:text-white">
              Terms and Conditions
            </a>
            <span aria-hidden="true">|</span>
            <a href="#home" className="hover:text-white">
              Sitemap
            </a>
          </div>

          <div className="flex items-center gap-5 text-white/80">
            <a href="#contact" aria-label="Facebook" className="hover:text-[#c4fffc]">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.8l.4-3.2h-3.2V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.2V14h2.9v8h3.4z" />
              </svg>
            </a>
            <a href="#contact" aria-label="LinkedIn" className="hover:text-[#c4fffc]">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2zM8 10H5.5v8H8v-8zm-1.25-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM18.5 13.5c0-2.4-1.3-3.7-3.2-3.7-1.2 0-1.9.7-2.3 1.3V10h-2.5v8H13v-4.3c0-1.1.2-2.1 1.5-2.1s1.5 1.2 1.5 2.2V18h2.5v-4.5z"
                />
              </svg>
            </a>
            <a href="#contact" aria-label="X" className="hover:text-[#c4fffc]">
              <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.7" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 3h4.2l4.4 6.2L17.9 3H20l-6.4 7.5L20.5 21h-4.2l-4.8-6.8L5.7 21H3.6l6.8-8L4 3z" />
              </svg>
            </a>
            <a href="#contact" aria-label="Xing" className="hover:text-[#c4fffc]">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.2 7.5c-.3 0-.5.2-.4.5l1.9 3.3-2.9 5.1c-.1.3.1.6.4.6h3.1c.5 0 .8-.3 1-.7l3-5.2c0 0-2-3.1-2-3.1-.2-.4-.5-.5-1-.5H4.2zM18.7 2.5c-.5 0-.8.3-1 .7l-6.1 10.8 3.9 7.1c.2.4.5.7 1 .7h3.1c.3 0 .5-.3.4-.6l-3.9-7.2 6.1-10.9c.1-.3-.1-.6-.4-.6h-3.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
