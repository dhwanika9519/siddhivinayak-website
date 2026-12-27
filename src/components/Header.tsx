import { useState, useRef, useEffect } from 'react';
import { Phone, Mail, Plus, Menu, X, ChevronDown } from 'lucide-react';
import { COMPANY_DROPDOWN_LINKS, DIVISIONS } from '../data/siteData';

interface HeaderProps {
  onSelectDivision?: (divisionId: string) => void;
}

export function Header({ onSelectDivision }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<'company' | 'division' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'company' | 'division' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass =
    'relative whitespace-nowrap shrink-0 text-[10px] font-bold tracking-[0.02em] text-[#121212] transition-colors hover:text-[#1d6e6a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d6e6a] lg:text-[11.5px] xl:text-[12.5px]';

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Teal Utility Bar matching screenshot */}
      <div className="relative z-20 bg-[#1d6e6a] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] font-medium sm:px-6 lg:px-10 xl:px-12 xl:text-[12px]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-7">
            <a
              href="tel:+919824548916"
              className="inline-flex items-center gap-2 whitespace-nowrap transition-opacity hover:opacity-85 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 fill-current" />
              <span>+91 98245 48916</span>
            </a>
            <a
              href="mailto:info@siddhivinayakind80.com"
              className="inline-flex items-center gap-2 whitespace-nowrap transition-opacity hover:opacity-85"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>info@siddhivinayakind80.com</span>
            </a>
          </div>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href="#contact"
              aria-label="Facebook"
              className="transition-opacity hover:opacity-80"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 22v-8h2.8l.4-3.2h-3.2V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.2V14h2.9v8h3.4z" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-80"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2zM8 10H5.5v8H8v-8zm-1.25-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM18.5 13.5c0-2.4-1.3-3.7-3.2-3.7-1.2 0-1.9.7-2.3 1.3V10h-2.5v8H13v-4.3c0-1.1.2-2.1 1.5-2.1s1.5 1.2 1.5 2.2V18h2.5v-4.5z"
                />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="X"
              className="transition-opacity hover:opacity-80"
            >
              <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.7" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 3h4.2l4.4 6.2L17.9 3H20l-6.4 7.5L20.5 21h-4.2l-4.8-6.8L5.7 21H3.6l6.8-8L4 3z" />
              </svg>
            </a>
            <a
              href="#contact"
              aria-label="Xing"
              className="transition-opacity hover:opacity-80"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.2 7.5c-.3 0-.5.2-.4.5l1.9 3.3-2.9 5.1c-.1.3.1.6.4.6h3.1c.5 0 .8-.3 1-.7l3-5.2c0 0-2-3.1-2-3.1-.2-.4-.5-.5-1-.5H4.2zM18.7 2.5c-.5 0-.8.3-1 .7l-6.1 10.8 3.9 7.1c.2.4.5.7 1 .7h3.1c.3 0 .5-.3.4-.6l-3.9-7.2 6.1-10.9c.1-.3-.1-.6-.4-.6h-3.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp white top edge + frosted translucent glass navbar overlapping hero pellets */}
      <div className="relative z-10 h-6 w-full bg-white" aria-hidden="true" />
      <div className="relative z-10 -mb-[78px] border-b border-black/10 bg-[#e6e7e8]/80 shadow-[0_4px_20px_rgba(18,18,18,0.08)] backdrop-blur-[6px] backdrop-saturate-150">
        <div
          ref={navRef}
          className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-10 xl:px-12"
        >
          <a
            href="#home"
            className="relative -mt-4 flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d6e6a]"
            aria-label="Siddhivinayak Enterprise home"
          >
            <img
              src="/assets/images/brand-logo.png?v=2"
              alt="Siddhivinayak Enterprise — Quality Beyond Expectation"
              referrerPolicy="no-referrer"
              className="h-[68px] w-auto object-contain sm:h-[76px] lg:h-[84px]"
            />
          </a>

          {/* Horizontal Nav — always visible from md (768px+) so all links show in desktop & preview panes */}
          <nav
            className="hidden items-center gap-3 md:flex lg:gap-5 xl:gap-7"
            aria-label="Primary navigation"
          >
            <a href="#home" className={navLinkClass}>
              HOME
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
                aria-expanded={openMenu === 'company'}
                className={`${navLinkClass} inline-flex cursor-pointer items-center gap-1`}
              >
                <span>COMPANY</span>
                <Plus
                  className={`h-3 w-3 text-[#121212] transition-transform duration-150 ${
                    openMenu === 'company' ? 'rotate-45 text-[#1d6e6a]' : ''
                  }`}
                />
              </button>
              {openMenu === 'company' && (
                <div className="absolute left-0 top-full mt-5 w-56 rounded-lg border border-[#d2d6e7] bg-white py-2 shadow-card">
                  {COMPANY_DROPDOWN_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="block px-4 py-2 text-[13px] font-medium text-[#121212] transition-colors hover:bg-[#e6f3f2] hover:text-[#1d6e6a]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'division' ? null : 'division')}
                aria-expanded={openMenu === 'division'}
                className={`${navLinkClass} inline-flex cursor-pointer items-center gap-1`}
              >
                <span>DIVISION</span>
                <Plus
                  className={`h-3 w-3 text-[#121212] transition-transform duration-150 ${
                    openMenu === 'division' ? 'rotate-45 text-[#1d6e6a]' : ''
                  }`}
                />
              </button>
              {openMenu === 'division' && (
                <div className="absolute left-0 top-full mt-5 w-72 rounded-lg border border-[#d2d6e7] bg-white py-2 shadow-card">
                  {DIVISIONS.slice(0, 6).map((div) => (
                    <a
                      key={div.id}
                      href="#divisions"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectDivision?.(div.id);
                      }}
                      className="block px-4 py-2 text-[12px] font-medium text-[#121212] transition-colors hover:bg-[#e6f3f2] hover:text-[#1d6e6a]"
                    >
                      {div.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#contact" className={navLinkClass}>
              VENDOR REGISTRATION
            </a>
            <a href="#maintenance" className={navLinkClass}>
              SHE POLICY
            </a>
            <a href="#services" className={navLinkClass}>
              GALLERY
            </a>
            <a href="#team" className={navLinkClass}>
              CAREER
            </a>
            <a href="#contact" className={navLinkClass}>
              CONTACT
            </a>
          </nav>

          {/* Mobile Hamburger (only below md / 768px) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#121212] transition-colors hover:bg-black/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="relative z-30 border-t border-[#d2d6e7]/70 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-md md:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#1d6e6a] hover:bg-[#f8f8f8]"
            >
              Home
            </a>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === 'company' ? null : 'company')
                }
                className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
              >
                <span>Company</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSubmenu === 'company' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSubmenu === 'company' && (
                <div className="ml-4 space-y-1 border-l border-[#d2d6e7] pl-3">
                  {COMPANY_DROPDOWN_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-3 py-2 text-sm text-[#3a3f47] hover:bg-[#f8f8f8]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === 'division' ? null : 'division')
                }
                className="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
              >
                <span>Division</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileSubmenu === 'division' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSubmenu === 'division' && (
                <div className="ml-4 space-y-1 border-l border-[#d2d6e7] pl-3">
                  {DIVISIONS.slice(0, 6).map((div) => (
                    <a
                      key={div.id}
                      href="#divisions"
                      onClick={() => {
                        setMobileOpen(false);
                        onSelectDivision?.(div.id);
                      }}
                      className="block rounded-md px-3 py-2 text-xs font-medium text-[#3a3f47] hover:bg-[#f8f8f8]"
                    >
                      {div.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
            >
              Vendor Registration
            </a>
            <a
              href="#maintenance"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
            >
              SHE Policy
            </a>
            <a
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
            >
              Gallery
            </a>
            <a
              href="#team"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-semibold text-[#121212] hover:bg-[#f8f8f8]"
            >
              Career
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-[#1d6e6a] px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
