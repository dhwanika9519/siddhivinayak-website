import { useState } from 'react';
import { MAINTENANCE_STAGES, type MaintenanceStage } from '../data/siteData';

function StageIcon({ icon }: { icon: MaintenanceStage['icon'] }) {
  switch (icon) {
    case 'cleaning':
      // Hand wiping / cleaning icon with sparkles matching screenshot
      return (
        <svg
          className="h-9 w-9 text-[#1d6e6a]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10.5 19.5c-2.5 0-4.5-1.8-4.5-4.3v-3.7c0-.7.5-1.2 1.2-1.2s1.2.5 1.2 1.2v1.6" />
          <path d="M8.4 13.1V8.6c0-.7.5-1.2 1.2-1.2s1.2.5 1.2 1.2v3.7" />
          <path d="M10.8 12.3V7.9c0-.7.5-1.2 1.2-1.2s1.2.5 1.2 1.2v4.4" />
          <path d="M13.2 12.3V9.5c0-.7.5-1.2 1.2-1.2s1.2.5 1.2 1.2v4.2l1.2-1.2c.5-.5 1.3-.5 1.8 0s.5 1.3 0 1.8l-3.4 3.4c-.9.9-2.2 1.8-4.7 1.8z" />
          <path d="M5 7l.4-1.2L6.6 5.4l-1.2-.4L5 3.8l-.4 1.2-1.2.4 1.2.4L5 7z" fill="currentColor" stroke="none" />
          <path d="M18.5 7.5l.3-.9.9-.3-.9-.3-.3-.9-.3.9-.9.3.9.3.3.9z" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="18.2" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'dismantling':
      // Dismantling / breaking apart component icon matching screenshot
      return (
        <svg
          className="h-9 w-9 text-[#1d6e6a]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 17.5h11.5c1.4 0 2.5-1 2.5-2.3 0-1.1-.8-2-1.8-2.2-.3-1.4-1.6-2.5-3.1-2.5-.6 0-1.2.2-1.7.5" />
          <path d="M11 6.5l3.8 1.9-2.9 5.8-3.8-1.9L11 6.5z" />
          <line x1="9.6" y1="9.3" x2="13.4" y2="11.2" />
          <line x1="7.2" y1="6.4" x2="5.6" y2="5.4" />
          <line x1="6.4" y1="9.5" x2="4.6" y2="9.3" />
          <line x1="16.8" y1="7.1" x2="18.4" y2="6" />
          <line x1="17.6" y1="10.2" x2="19.4" y2="9.9" />
          <path d="M4.5 17.5c0-1.1.9-2 2-2h1.2" />
        </svg>
      );
    case 'reconditioning':
      // Solid bold gear icon matching screenshot
      return (
        <svg
          className="h-9 w-9 fill-[#1d6e6a]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19.14 12.94a7.7 7.7 0 0 0 .06-.94c0-.32-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.1 7.1 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.49-.42h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.58.23-1.12.54-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.62-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.3.6.22l2.39-.96c.5.4 1.04.71 1.62.94l.36 2.54c.05.24.25.42.49.42h3.84c.24 0 .44-.18.49-.42l.36-2.54c.58-.23 1.12-.54 1.62-.94l2.39.96c.22.08.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" />
        </svg>
      );
    case 'assembly':
      // 3D cube with 4 inward arrows matching screenshot
      return (
        <svg
          className="h-9 w-9 text-[#1d6e6a]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 7.5l4 2.3v4.4L12 16.5l-4-2.3V9.8L12 7.5z" />
          <path d="M8 9.8l4 2.3 4-2.3" />
          <line x1="12" y1="12.1" x2="12" y2="16.5" />
          <path d="M4.5 4.5l3 3" />
          <path d="M7.5 5.2v2.3H5.2" />
          <path d="M19.5 4.5l-3 3" />
          <path d="M16.5 5.2v2.3h2.3" />
          <path d="M4.5 19.5l3-3" />
          <path d="M7.5 18.8v-2.3H5.2" />
          <path d="M19.5 19.5l-3-3" />
          <path d="M16.5 18.8v-2.3h2.3" />
        </svg>
      );
  }
}

export function AdhesivesAndMaintenance() {
  const [activeStageId, setActiveStageId] = useState<string>(MAINTENANCE_STAGES[0].id);
  const activeStage =
    MAINTENANCE_STAGES.find((s) => s.id === activeStageId) ?? MAINTENANCE_STAGES[0];

  return (
    <>
      {/* Adhesives Radial Selector Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#d2d6e7]/60 bg-[#f0f1f3] p-2 shadow-card">
                <img
                  src="/assets/images/adhesives-chart.jpg"
                  alt="Araldite industrial adhesives selector chart comparing pot life, operating temperature, and substrates"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full rounded object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#121212] sm:text-[34px]">
                ADHESIVES FOR YOUR INDUSTRIAL APPLICATION
              </h2>
              <p className="mt-5 text-[14px] leading-[1.75] text-[#2a2f36]">
                Known for their strong bond and durability, epoxy adhesives are widely
                used in automotive assembly for bonding metal, plastic, and glass parts.
                They provide high shear strength and resistance to vibrations, making them
                ideal for structural parts.
              </p>
              <p className="mt-4 text-[14px] leading-[1.75] text-[#2a2f36]">
                Polyurethane Adhesives: Flexible and impact-resistant, polyurethane
                adhesives are used in automotive body parts, windshield bonding, and
                interior trim.
              </p>
              <p className="mt-4 text-[14px] leading-[1.75] text-[#2a2f36]">
                Acrylic Adhesives: These are used for quick assembly and bonding of
                automotive parts, providing strong and durable bonds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Products Full-Width Teal Banner matching screenshot */}
      <section
        id="maintenance"
        className="relative overflow-hidden bg-[#1a6965] py-16 text-white sm:py-20"
      >
        <img
          src="/assets/images/welcome-lab.jpg"
          alt="Chemical engineers collaborating in a laboratory"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
        <div
          className="absolute inset-0 bg-[#1d6e6a]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <h2 className="text-center text-[26px] font-extrabold tracking-[0.03em] text-white sm:text-[32px]">
            MAINTENANCE PRODUCTS
          </h2>

          {/* Continuous horizontal line connecting 4 solid white circles matching screenshot */}
          <div className="relative mt-12">
            {/* Horizontal connecting line behind the circles on desktop/tablet */}
            <div
              className="pointer-events-none absolute left-0 right-0 top-[46px] hidden h-px bg-white/75 md:block"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-x-6">
              {MAINTENANCE_STAGES.map((stage) => {
                const isActive = stage.id === activeStageId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    aria-pressed={isActive}
                    className="group flex cursor-pointer flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <div
                      className={`flex h-[92px] w-[92px] items-center justify-center rounded-full bg-white shadow-md transition-transform duration-200 ${
                        isActive
                          ? 'scale-105 ring-4 ring-white/35'
                          : 'group-hover:scale-105'
                      }`}
                    >
                      <StageIcon icon={stage.icon} />
                    </div>
                    <span
                      className={`mt-5 text-[14px] font-extrabold tracking-[0.04em] transition-colors ${
                        isActive ? 'text-[#c4fffc]' : 'text-white group-hover:text-[#c4fffc]'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-5xl text-center">
            <p className="text-[13px] leading-[1.75] text-white/95 sm:text-[14px]">
              {activeStage.description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
