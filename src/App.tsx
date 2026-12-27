/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroAndPillars } from './components/HeroAndPillars';
import { DivisionsSection } from './components/DivisionsSection';
import { AboutAndStats } from './components/AboutAndStats';
import { ServicesCarousel } from './components/ServicesCarousel';
import { AdhesivesAndMaintenance } from './components/AdhesivesAndMaintenance';
import { TeamSection } from './components/TeamSection';
import { ChemicalSpecsSection } from './components/ChemicalSpecsSection';
import { PartnersSection } from './components/PartnersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DetailModal, type ModalContent } from './components/DetailModal';
import {
  DIVISIONS,
  type DivisionItem,
  type ServiceItem,
  type TeamMember,
  type ValuePillar,
} from './data/siteData';

export default function App() {
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);

  const openPillarModal = (pillar: ValuePillar) => {
    setModalContent({
      kicker: 'SIDDHIVINAYAK ENTERPRISE',
      title: pillar.title,
      description: pillar.fullDescription,
      highlights: pillar.highlights,
      ctaLabel: 'Request Technical Consultation',
      ctaHref: '#contact',
    });
  };

  const openDivisionModal = (division: DivisionItem) => {
    setModalContent({
      kicker: 'BUSINESS DIVISION',
      title: division.title,
      description: division.summary,
      image: division.image,
      highlights: division.applications,
      ctaLabel: 'Request Product Quote',
      ctaHref: '#contact',
    });
  };

  const openDivisionById = (divisionId: string) => {
    const found = DIVISIONS.find((d) => d.id === divisionId);
    if (found) openDivisionModal(found);
  };

  const openAboutModal = () => {
    setModalContent({
      kicker: 'ABOUT OUR COMPANY',
      title: 'Siddhivinayak Enterprise',
      description:
        'From a family-run distribution enterprise to a trusted global chemical partner serving over 5,000 customers across 10+ branches, Siddhivinayak Enterprise delivers specialty materials, formulations, and technical support from Ahmedabad to industrial leaders worldwide.',
      image: '/assets/images/welcome-lab.jpg',
      meta: [
        { label: 'HEAD OFFICE', value: 'Ahmedabad-380006, Gujarat, India' },
        { label: 'KEY PRINCIPALS', value: 'BASF, Dow, DuPont, Merck, Henkel, Huntsman' },
        { label: 'EXPERIENCE', value: '5+ Years Expertise · 10+ Years Heritage' },
        { label: 'CUSTOMER NETWORK', value: '5,000+ Industrial Clients' },
      ],
      highlights: [
        'Full regulatory documentation including COA, MSDS, and batch traceability',
        'Dedicated laboratories and Adhesive Competence Center',
        'Custom repacking, decanting, and toll blending services',
      ],
      ctaLabel: 'Get In Touch',
      ctaHref: '#contact',
    });
  };

  const openServiceModal = (service: ServiceItem) => {
    setModalContent({
      kicker: 'WHAT WE OFFER',
      title: service.title,
      description: service.summary.replace(/\.\.\.\s*$/, '.'),
      image: service.image,
      highlights: service.details,
      ctaLabel: 'Schedule Service Support',
      ctaHref: '#contact',
    });
  };

  const openMemberModal = (member: TeamMember) => {
    setModalContent({
      kicker: 'CONTACT OUR EXPERT',
      title: member.name,
      description: member.bio,
      image: member.image,
      meta: [
        { label: 'ROLE', value: member.role },
        { label: 'SPECIALTY', value: member.specialty },
        { label: 'DIRECT PHONE', value: member.phone },
        { label: 'EMAIL', value: member.email },
      ],
      ctaLabel: 'Send a Message',
      ctaHref: '#contact',
    });
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#121212]">
      <Header onSelectDivision={openDivisionById} />

      <main>
        <HeroAndPillars onSelectPillar={openPillarModal} />
        <DivisionsSection onSelectDivision={openDivisionModal} />
        <AboutAndStats onReadMore={openAboutModal} />
        <ServicesCarousel onSelectService={openServiceModal} />
        <AdhesivesAndMaintenance />
        <TeamSection onSelectMember={openMemberModal} />
        <ChemicalSpecsSection />
        <PartnersSection />
        <ContactSection />
      </main>

      <Footer />

      <DetailModal content={modalContent} onClose={() => setModalContent(null)} />
    </div>
  );
}
