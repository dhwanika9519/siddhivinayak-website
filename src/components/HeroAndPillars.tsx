import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Factory, ClipboardList, Settings } from 'lucide-react';
import { HERO_SLIDES, VALUE_PILLARS, type ValuePillar } from '../data/siteData';

interface HeroAndPillarsProps {
  onSelectPillar: (pillar: ValuePillar) => void;
}

function PillarIcon({ type }: { type: ValuePillar['icon'] }) {
  if (type === 'industry') return <Factory className="h-7 w-7 text-[#1d6e6a]" strokeWidth={1.8} />;
  if (type === 'solutions') return <ClipboardList className="h-7 w-7 text-[#121212]" strokeWidth={1.8} />;
  return <Settings className="h-7 w-7 text-[#1d6e6a]" strokeWidth={1.8} />;
}

export function HeroAndPillars({ onSelectPillar }: HeroAndPillarsProps) {
  // Start on slide 3 (colorful pellets) to match the reference layout immediately
  const [activeIndex, setActiveIndex] = useState(2);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="w-full">
      {/* Full-bleed Hero Banner flowing cleanly behind the frosted navbar */}
      <div className="relative h-[400px] w-full overflow-hidden bg-[#0c0d0d] sm:h-[470px] lg:h-[520px] xl:h-[580px]">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Left / Right Teal Circular Arrows vertically centered in visible hero area below navbar */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="absolute left-4 top-[calc(50%+39px)] z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1d6e6a] text-white shadow-md transition-colors hover:bg-[#155350] sm:left-8 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="absolute right-4 top-[calc(50%+39px)] z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1d6e6a] text-white shadow-md transition-colors hover:bg-[#155350] sm:right-8 sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom Horizontal Bar Indicators matching screenshot */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-[5px] w-9 cursor-pointer transition-colors duration-200 sm:w-11 ${
                idx === activeIndex
                  ? 'bg-white'
                  : 'bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 3-Column Full-Width Photo-Backed Value Pillars Strip matching screenshot */}
      <div className="grid w-full grid-cols-1 md:grid-cols-3">
        {VALUE_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="group relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden px-6 py-10 text-center text-white sm:px-8 lg:min-h-[310px] lg:px-12 lg:py-12"
          >
            {/* Individual background photo per column */}
            <img
              src={pillar.backgroundImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Distinct color tint per column (teal / dark charcoal / sage teal) */}
            <div
              className={`absolute inset-0 ${pillar.overlayClass}`}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <PillarIcon type={pillar.icon} />
              </div>
              <h2 className="text-[19px] font-extrabold tracking-[0.03em] text-white sm:text-[21px]">
                {pillar.title}
              </h2>
              <p className="mt-3 max-w-[380px] text-[13px] font-medium leading-[1.6] text-white/95 sm:text-[13.5px]">
                {pillar.summary}
              </p>
              <button
                type="button"
                onClick={() => onSelectPillar(pillar)}
                className={`mt-6 cursor-pointer rounded-full border border-white/80 bg-transparent px-7 py-2 text-[12px] font-semibold tracking-wide text-white transition-colors hover:bg-white ${pillar.hoverTextClass}`}
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
