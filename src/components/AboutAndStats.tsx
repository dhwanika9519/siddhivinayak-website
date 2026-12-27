import { UserCheck, MapPinned, Users } from 'lucide-react';

interface AboutAndStatsProps {
  onReadMore: () => void;
}

const STATS = [
  { id: 'years', value: '5+', label: 'YEARS OF EXPERTISE', icon: UserCheck },
  { id: 'branches', value: '10+', label: 'GLOBAL BRANCHES', icon: MapPinned },
  { id: 'customers', value: '5,000+', label: 'CUSTOMERS', icon: Users },
];

export function AboutAndStats({ onReadMore }: AboutAndStatsProps) {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-[1380px] px-4 pb-14 sm:px-6 lg:px-10 lg:pb-16">
        {/* Welcome split block */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] overflow-hidden rounded-lg bg-[#f8f8f8] shadow-card">
              <img
                src="/assets/images/feature-business.jpg"
                alt="Chemical engineers reviewing process diagrams at Siddhivinayak Enterprise"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[12px] font-bold tracking-[0.08em] text-[#121212]">
              WELCOME TO
            </p>
            <h2 className="mt-1.5 text-[28px] font-extrabold leading-tight tracking-tight text-[#1d6e6a] sm:text-[34px]">
              SIDDHIVINAYAK ENTERPRISE
            </h2>

            <p className="mt-5 text-[14px] leading-[1.75] text-[#2a2f36]">
              <strong className="font-semibold text-[#1d6e6a]">
                Siddhivinayak Enterprise
              </strong>{' '}
              serves as a trusted distributor and solutions provider, combining advanced
              technological offerings from industry leaders with decades of expertise in
              process and application technology. We align with emerging market trends,
              delivering innovative solutions to businesses for over{' '}
              <strong className="font-semibold text-[#121212]">10 years</strong>. Evolving
              from a family-run enterprise to a global presence, we are proud to have
              earned the trust of leading chemical companies like BASF, DuPont, Dow,
              Henkel, and Huntsman. Our commitment to quality and innovation defines our
              solutions and services.
            </p>

            <p className="mt-4 text-[14px] leading-[1.75] text-[#2a2f36]">
              <strong className="font-semibold text-[#1d6e6a]">
                Siddhivinayak Enterprise
              </strong>{' '}
              offers specialized solutions for industries such as automotive engineering,
              construction, plastics, electrical, aerospace, marine, container and cabinet
              manufacturing, wind energy, packaging, and hygiene and material protection
              for textiles and plastics.
            </p>

            <p className="mt-4 text-[14px] leading-[1.75] text-[#2a2f36]">
              Our diverse portfolio includes a wide range of products such as adhesives,
              sealants, composite materials, resins, electronic casting and encapsulation,
              lubricant additives, packaging and labeling adhesives, as well as additives
              for hygiene and material protection.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onReadMore}
                className="cursor-pointer rounded-full bg-[#121212] px-7 py-2.5 text-[12px] font-semibold tracking-wide text-white transition-colors hover:bg-[#1d6e6a]"
              >
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Teal KPI Stats Banner matching screenshot */}
      <div className="w-full bg-[#17615d] text-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3 sm:gap-6 sm:px-6 lg:px-10 lg:py-12">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center justify-center text-center"
              >
                <div className="mb-4 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/40 shadow-sm">
                  <Icon className="h-7 w-7 text-[#104946]" strokeWidth={1.9} />
                </div>
                <span className="text-[32px] font-extrabold leading-none tracking-tight text-white tabular-nums sm:text-[36px]">
                  {stat.value}
                </span>
                <span className="mt-2.5 text-[11px] font-bold tracking-[0.08em] text-white/95">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
