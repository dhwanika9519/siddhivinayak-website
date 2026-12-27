import { CHEMICAL_SPECS } from '../data/siteData';

export function ChemicalSpecsSection() {
  return (
    <section id="specifications" className="w-full bg-[#121212] text-white">
      {CHEMICAL_SPECS.map((spec, index) => {
        const isImageRight = spec.imageSide === 'right';
        return (
          <div
            key={spec.id}
            className={`grid grid-cols-1 border-b border-white/10 lg:grid-cols-12 ${
              index === CHEMICAL_SPECS.length - 1 ? 'border-b-0' : ''
            }`}
          >
            {/* Diagram Panel */}
            <div
              className={`flex items-center justify-center bg-white p-8 sm:p-10 lg:col-span-4 ${
                isImageRight ? 'lg:order-3' : 'lg:order-1'
              }`}
            >
              <img
                src={spec.image}
                alt={`Chemical structure diagram for ${spec.title}`}
                referrerPolicy="no-referrer"
                className="h-auto max-h-48 w-full max-w-[260px] object-contain"
              />
            </div>

            {/* Product Summary Dark Panel */}
            <div
              className={`flex flex-col justify-center bg-[#0d0d0d] px-6 py-10 sm:px-10 lg:col-span-4 lg:py-12 ${
                isImageRight ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              <h3 className="text-[20px] font-bold leading-snug tracking-[0.02em] text-white sm:text-[22px]">
                {spec.title}
              </h3>
              <p className="mt-3 text-[13px] font-medium text-white/90 tabular-nums">
                Chemical Formula: {spec.formula}
              </p>
              <p className="mt-4 text-[13px] leading-relaxed text-white/75">
                {spec.description}
              </p>
            </div>

            {/* Technical Specification Panel */}
            <div
              className={`flex flex-col justify-center border-t border-white/10 bg-[#121212] px-6 py-10 sm:px-10 lg:col-span-4 lg:border-l lg:border-t-0 lg:py-12 ${
                isImageRight ? 'lg:order-2 lg:border-r' : 'lg:order-3'
              }`}
            >
              <h4 className="text-[19px] font-bold text-white">
                Technical Specification
              </h4>
              <dl className="mt-5 space-y-4 text-[12px]">
                <div>
                  <dt className="font-semibold tracking-[0.06em] text-white/60">
                    SYNONYMS
                  </dt>
                  <dd className="mt-1 font-medium leading-relaxed text-white/95">
                    {spec.synonyms}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-[0.06em] text-white/60">
                    MOLECULAR WEIGHT
                  </dt>
                  <dd className="mt-1 font-medium text-white/95 tabular-nums">
                    {spec.molecularWeight}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold tracking-[0.06em] text-white/60">
                    PHYSICAL APPEARANCE
                  </dt>
                  <dd className="mt-1 font-medium text-white/95">
                    {spec.appearance}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        );
      })}
    </section>
  );
}
