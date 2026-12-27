import { Pipette, Pill, Share2, Droplets } from 'lucide-react';
import { DIVISIONS, type DivisionItem } from '../data/siteData';

interface DivisionsSectionProps {
  onSelectDivision: (division: DivisionItem) => void;
}

function DivisionIcon({ icon }: { icon: DivisionItem['icon'] }) {
  const cls = 'h-6 w-6 text-white';
  switch (icon) {
    case 'droplet':
    case 'swatch':
      return <Pipette className={cls} strokeWidth={1.7} />;
    case 'flask':
      // Periodic element tile for Sulphur (atomic number 16, symbol S) matching screenshot
      return (
        <svg
          className="h-6 w-6 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <text
            x="12"
            y="10.2"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="5"
            fontWeight="600"
          >
            16
          </text>
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="7.5"
            fontWeight="700"
          >
            S
          </text>
        </svg>
      );
    case 'waves':
    case 'shield':
      return <Droplets className={cls} strokeWidth={1.7} />;
    case 'factory':
      return <Share2 className={cls} strokeWidth={1.7} />;
    case 'pill':
      return <Pill className={cls} strokeWidth={1.7} />;
    case 'beaker':
      // Clean square chemical label icon matching screenshot
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
  }
}

export function DivisionsSection({ onSelectDivision }: DivisionsSectionProps) {
  return (
    <section id="divisions" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {DIVISIONS.map((division) => (
            <button
              key={division.id}
              type="button"
              onClick={() => onSelectDivision(division)}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[6px] bg-[#f8f8f8] text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(29,110,106,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6e6a]"
            >
              {/* Image wrapper with centered overlapping teal circle badge */}
              <div className="relative aspect-[1/0.92] w-full bg-white">
                <div className="h-full w-full overflow-hidden rounded-t-[6px]">
                  <img
                    src={division.image}
                    alt={division.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute bottom-0 left-1/2 z-10 flex h-[54px] w-[54px] -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-[#1d6e6a] shadow-md transition-transform duration-200 group-hover:scale-105">
                  <DivisionIcon icon={division.icon} />
                </div>
              </div>

              {/* Clean light-gray bottom title panel matching screenshot */}
              <div className="flex flex-1 flex-col items-center justify-start bg-[#f8f8f8] px-5 pb-7 pt-11">
                <h3 className="text-[13px] font-extrabold leading-snug tracking-[0.03em] text-[#121212] transition-colors group-hover:text-[#1d6e6a]">
                  {division.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
