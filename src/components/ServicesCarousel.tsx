import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Microscope,
  Presentation,
  SlidersHorizontal,
  Blend,
  Layers,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

interface ServicesCarouselProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'h-5 w-5 text-white';
  switch (icon) {
    case 'microscope':
      return <Microscope className={cls} />;
    case 'presentation':
      return <Presentation className={cls} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} />;
    case 'blend':
      return <Blend className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
  }
}

export function ServicesCarousel({ onSelectService }: ServicesCarouselProps) {
  const [startIdx, setStartIdx] = useState(0);

  const visibleCount = 3;
  const maxStart = Math.max(0, SERVICES.length - visibleCount);

  const handlePrev = () => {
    setStartIdx((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const visibleServices = [
    SERVICES[startIdx % SERVICES.length],
    SERVICES[(startIdx + 1) % SERVICES.length],
    SERVICES[(startIdx + 2) % SERVICES.length],
  ];

  return (
    <section id="services" className="bg-[#f8f8f8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading Split matching Figma PDF */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.1em] text-[#121212]">
              WHAT WE OFFER
            </p>
            <h2 className="mt-1 text-[28px] font-extrabold leading-tight tracking-tight text-[#1d6e6a] sm:text-[34px]">
              OUR SERVICES
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[14px] leading-relaxed text-[#3a3f47]">
              We offer you innovative solutions and the appropriate services around your
              application. With technical advice and training, we support you through
              know-how transfer in production and development. On request, we conduct
              customer-specific application tests in our laboratories and in the Adhesive
              Competence Center. Our refill and formulation service enables need-based
              quantities and creates more flexibility for your processes.
            </p>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="relative">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous services"
            className="absolute -left-3 top-[38%] z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#121212] text-white shadow-md transition-colors hover:bg-[#1d6e6a] sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next services"
            className="absolute -right-3 top-[38%] z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#121212] text-white shadow-md transition-colors hover:bg-[#1d6e6a] sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#d2d6e7]/70 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#eaecef]">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 flex h-11 w-11 items-center justify-center rounded-tr-lg bg-[#1d6e6a] shadow-md">
                    <ServiceIcon icon={service.icon} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[16px] font-bold tracking-[0.02em] text-[#121212] group-hover:text-[#1d6e6a]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-[#454b54]">
                    {service.summary}
                  </p>
                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      aria-label={`Read more about ${service.title}`}
                      className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#1d6e6a] transition-transform duration-150 hover:translate-x-1"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
