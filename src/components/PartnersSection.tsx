import { PARTNERS } from '../data/siteData';

export function PartnersSection() {
  return (
    <section id="partners" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-bold tracking-[0.1em] text-[#121212]">
              PARTNERS
            </p>
            <h2 className="mt-1.5 text-[28px] font-extrabold leading-tight tracking-tight text-[#1d6e6a] sm:text-[34px]">
              OUR PARTNERS IN INDIA
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  title={`${partner.name} — ${partner.category}`}
                  className="flex aspect-square items-center justify-center rounded-full border border-[#d2d6e7] bg-white p-5 shadow-[0_6px_18px_-10px_rgba(18,18,18,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1d6e6a]/50 hover:shadow-card-hover"
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    referrerPolicy="no-referrer"
                    className="h-full max-h-[96px] w-full max-w-[116px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
