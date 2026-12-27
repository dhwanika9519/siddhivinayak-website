import { TEAM_MEMBERS, type TeamMember } from '../data/siteData';

interface TeamSectionProps {
  onSelectMember: (member: TeamMember) => void;
}

export function TeamSection({ onSelectMember }: TeamSectionProps) {
  return (
    <section id="team" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-bold tracking-[0.12em] text-[#121212]">
            OUR TEAM
          </p>
          <h2 className="mt-1 text-[28px] font-extrabold tracking-tight text-[#1d6e6a] sm:text-[34px]">
            CONTACT OUR EXPERTS!
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember(member)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#d2d6e7]/80 bg-white text-center shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6e6a]"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#f8f8f8]">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top grayscale transition-transform duration-300 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="flex flex-1 flex-col items-center px-5 py-6">
                <h3 className="text-[15px] font-bold tracking-[0.03em] text-[#1d6e6a]">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#454b54]">
                  {member.bio}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
