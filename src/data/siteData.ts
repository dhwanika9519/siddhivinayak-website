export interface HeroSlide {
  id: number;
  image: string;
  alt: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  summary: string;
  fullDescription: string;
  highlights: string[];
  icon: 'industry' | 'solutions' | 'services';
  backgroundImage: string;
  overlayClass: string;
  hoverTextClass: string;
}

export interface DivisionItem {
  id: string;
  title: string;
  image: string;
  icon: 'droplet' | 'flask' | 'waves' | 'shield' | 'factory' | 'pill' | 'beaker' | 'swatch';
  badgeTone: 'teal' | 'light';
  summary: string;
  applications: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  icon: 'microscope' | 'presentation' | 'sliders' | 'blend' | 'layers';
  summary: string;
  details: string[];
}

export interface MaintenanceStage {
  id: string;
  label: string;
  icon: 'cleaning' | 'dismantling' | 'reconditioning' | 'assembly';
  description: string;
  benefits: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialty: string;
  image: string;
  email: string;
  phone: string;
}

export interface ChemicalSpec {
  id: string;
  title: string;
  formula: string;
  description: string;
  synonyms: string;
  molecularWeight: string;
  appearance: string;
  image: string;
  imageSide: 'left' | 'right';
}

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  category: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: '/assets/images/hero-chip.jpg',
    alt: 'Precision electronic component assembly with warm studio illumination',
  },
  {
    id: 2,
    image: '/assets/images/welcome-lab.jpg',
    alt: 'Chemical engineers reviewing process diagrams in a modern laboratory',
  },
  {
    id: 3,
    image: '/assets/images/hero-pellets.jpg',
    alt: 'Colorful industrial chemical granules and pigments arranged in rows',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'industry',
    title: 'YOUR INDUSTRY',
    icon: 'industry',
    backgroundImage: '/assets/images/maintenance-bg.jpg',
    overlayClass: 'bg-[#1a6a66]/85',
    hoverTextClass: 'hover:text-[#1d6e6a]',
    summary:
      'We know the specific requirements and processes of your industry. After all, we not only sell products, but also application technical solutions that will bring you innovation.',
    fullDescription:
      'Across automotive engineering, construction, plastics, electrical, aerospace, marine, container manufacturing, wind energy, packaging, hygiene, and textiles, Siddhivinayak Enterprise tailors technical raw-material strategies directly to your production environment.',
    highlights: [
      'Application-specific guidance across 12+ industrial verticals',
      'Process optimization aligned with global OEM compliance standards',
      'Dedicated technical account specialists for production trials',
    ],
  },
  {
    id: 'solutions',
    title: 'OUR SOLUTIONS',
    icon: 'solutions',
    backgroundImage: '/assets/images/service-training.jpg',
    overlayClass: 'bg-[#151817]/82',
    hoverTextClass: 'hover:text-[#121212]',
    summary:
      'Here you will find the technologies of the leading brand manufacturers — from adhesives, electrical potting compounds, composite and tooling material to additives, pigments and dyes for the coatings,...',
    fullDescription:
      'Our curated portfolio connects Indian manufacturers with world-class chemical principals including BASF, Dow, DuPont, Merck, Henkel, Huntsman, Porcher Industries, and Songwon — backed by assured supply continuity and batch traceability.',
    highlights: [
      'Structural adhesives, sealants, and electrical potting compounds',
      'High-purity pigments, dyestuffs, and reactive dye intermediates',
      'Water treatment resins, bulk sulphur derivatives, and specialty additives',
    ],
  },
  {
    id: 'services',
    title: 'OUR SERVICES',
    icon: 'services',
    backgroundImage: '/assets/images/service-competence.jpg',
    overlayClass: 'bg-[#367e7a]/82',
    hoverTextClass: 'hover:text-[#1d6e6a]',
    summary:
      'As a competence center, we combine many years of experience with raw materials and in-depth application knowledge in order to best support you with our individualized services for your formulations or',
    fullDescription:
      'Beyond reliable distribution, our technical laboratories, hands-on training programs, custom decanting, and precision blending help your R&D and plant teams cut cycle times and scale new formulations with confidence.',
    highlights: [
      'Analytical & application testing in dedicated chemical labs',
      'Hands-on technical workshops and formulation transfer',
      'Flexible repacking, decanting, and custom lot blending',
    ],
  },
];

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'dyestuff-1',
    title: 'DYESTUFF DIVISION',
    image: '/assets/images/division-dyestuff.jpg',
    icon: 'droplet',
    badgeTone: 'teal',
    summary:
      'Reactive, acid, disperse, and specialty dyestuffs engineered for exceptional color fastness, shade reproducibility, and low-effluent textile processing.',
    applications: ['Cotton & cellulosic dyeing', 'Technical textiles & denim', 'Paper & leather coloration'],
  },
  {
    id: 'sulphur-bulk',
    title: 'SULPHUR & BULK CHEMICAL DIVISION',
    image: '/assets/images/division-sulphur.jpg',
    icon: 'flask',
    badgeTone: 'light',
    summary:
      'High-purity elemental sulphur, sulphuric acid derivatives, and essential industrial bulk chemicals delivered on dependable schedules nationwide.',
    applications: ['Fertilizer & agrochemical synthesis', 'Rubber vulcanization', 'Refinery & mining processes'],
  },
  {
    id: 'water-purification-1',
    title: 'WATER PURIFICATION DIVISION',
    image: '/assets/images/division-water.jpg',
    icon: 'waves',
    badgeTone: 'teal',
    summary:
      'Integrated flocculants, coagulants, ion-exchange resins, and membrane antiscalants supporting sustainable industrial and municipal water recovery.',
    applications: ['Effluent & sewage treatment (ETP/STP)', 'Zero Liquid Discharge (ZLD)', 'Boiler & cooling tower conditioning'],
  },
  {
    id: 'water-purification-2',
    title: 'WATER PURIFICATION DIVISION',
    image: '/assets/images/division-water.jpg',
    icon: 'shield',
    badgeTone: 'teal',
    summary:
      'Advanced disinfection chemistry, RO plant consumables, and analytical dosing support built to extend membrane life and lower operating cost.',
    applications: ['Reverse osmosis pretreatment', 'Municipal drinking water safety', 'Food & beverage process water'],
  },
  {
    id: 'chlor-alkali',
    title: 'CHLOR ALKALI DIVISION',
    image: '/assets/images/division-chlor-alkali.jpg',
    icon: 'factory',
    badgeTone: 'teal',
    summary:
      'Caustic soda flakes and lye, liquid chlorine, hydrochloric acid, and sodium hypochlorite supplied under strict hazardous-handling safety norms.',
    applications: ['Pulp & paper bleaching', 'Alumina & soap manufacturing', 'Industrial pH neutralization'],
  },
  {
    id: 'pharma',
    title: 'PHARMA DIVISION',
    image: '/assets/images/division-pharma.jpg',
    icon: 'pill',
    badgeTone: 'light',
    summary:
      'Pharmaceutical-grade excipients, fine solvents, and high-purity intermediates backed by complete COA, MSDS, and regulatory documentation.',
    applications: ['API synthesis intermediates', 'Sterile & oral dosage excipients', 'Quality-control analytical reagents'],
  },
  {
    id: 'dye-intermediate',
    title: 'DYE INTERMEDIATE DIVISION',
    image: '/assets/images/division-dye-intermediate.jpg',
    icon: 'beaker',
    badgeTone: 'teal',
    summary:
      'Consistent vinyl sulphone esters, H-acid, J-acid, and aromatic amine intermediates formulated for reactive and disperse dye manufacturers.',
    applications: ['Reactive dye synthesis', 'Pigment & optical brightener production', 'Custom organic intermediates'],
  },
  {
    id: 'dyestuff-2',
    title: 'DYESTUFF DIVISION',
    image: '/assets/images/division-dyestuff.jpg',
    icon: 'swatch',
    badgeTone: 'teal',
    summary:
      'Custom shade matching, high-concentration liquid dyes, and eco-compliant disperse formulations tailored to export-grade textile mills.',
    applications: ['Digital & rotary textile printing', 'Synthetic fiber dyeing', 'Automotive upholstery textiles'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'laboratories',
    title: 'LABORATORIES',
    image: '/assets/images/service-laboratories.jpg',
    icon: 'microscope',
    summary:
      'In our laboratories, we combine application-technical tests and analytical investigations with first-class technical expertise. For the testing of adhesives, textil...',
    details: [
      'Lap-shear, peel, and thermal-resistance adhesive testing',
      'Spectrophotometric color matching and wash-fastness audits',
      'Rapid incoming raw-material purity verification and COA validation',
    ],
  },
  {
    id: 'technical-training',
    title: 'TECHNICAL TRAINING',
    image: '/assets/images/service-training.jpg',
    icon: 'presentation',
    summary:
      'As an interface between the chemical industry and the processing industry, we feel responsible for sharing our product and practical knowledge with users. ...',
    details: [
      'On-site operator workshops for safe bonding and chemical handling',
      'Application seminars co-hosted with global principal engineers',
      'Troubleshooting sessions tailored to your active production line',
    ],
  },
  {
    id: 'decanting-customizing',
    title: 'DECANTING & CUSTOMIZING',
    image: '/assets/images/service-decanting.jpg',
    icon: 'sliders',
    summary:
      'More convenience, flexibility and cost-effectiveness when dosing specialty chemicals. We make this possible with our customized refill service. On...',
    details: [
      'Flexible pack sizes from precision cartridges to IBC totes',
      'Reduced waste and lower inventory holding costs',
      'Clean-room compatible repackaging with full batch labeling',
    ],
  },
  {
    id: 'mixing-blending',
    title: 'MIXING, BLENDING & FORMULATING',
    image: '/assets/images/service-blending.jpg',
    icon: 'blend',
    summary:
      'Custom pre-blended chemical systems and toll formulations engineered to simplify dosing, eliminate weighing errors, and boost batch repeatability.',
    details: [
      'Homogeneous liquid and dry-powder custom blending',
      'Strict viscosity, solids-content, and moisture quality checks',
      'Confidential recipe handling under mutual NDA',
    ],
  },
  {
    id: 'adhesive-competence',
    title: 'ADHESIVE COMPETENCE CENTER',
    image: '/assets/images/service-competence.jpg',
    icon: 'layers',
    summary:
      'Dedicated substrate selection, pot-life calibration, and joint-design consulting for structural epoxy, polyurethane, and acrylic bonding challenges.',
    details: [
      'Multi-substrate bonding trials for metals, composites, and plastics',
      'Dispensing equipment compatibility and curing cycle optimization',
      'Field failure analysis and replacement specification support',
    ],
  },
];

export const MAINTENANCE_STAGES: MaintenanceStage[] = [
  {
    id: 'cleaning',
    label: 'CLEANING',
    icon: 'cleaning',
    description:
      'In the maintenance process of capital goods, time is one of the most important factors. It is therefore all the more important to select the right chemical agent. For example, selecting an efficient cleaner from Bonderite can save up to 20% time when steaming down chassis before disassembling components. In assembly, you must be able to rely on proven products that are designed for a wide range of applications.',
    benefits: [
      'Removes grease, carbonized oil, and process residue up to 30% faster',
      'Low-VOC, operator-safe formulations compatible with sensitive alloys',
      'Ideal preparation step prior to inspection or coating',
    ],
  },
  {
    id: 'dismantling',
    label: 'DISMANTLING',
    icon: 'dismantling',
    description:
      'Seized fasteners, corroded flanges, and bonded assemblies slow down scheduled plant turnarounds. Penetrating lubricants and specialized release agents reduce mechanical damage and lower downtime across heavy industrial equipment.',
    benefits: [
      'Rapid capillary penetration into oxidized threads and bearings',
      'Reduces risk of bolt shearing and housing distortion',
      'Safe use across high-temperature turbine and gearbox components',
    ],
  },
  {
    id: 'reconditioning',
    label: 'RECONDITIONING',
    icon: 'reconditioning',
    description:
      'Extend the service life of worn shafts, pumps, valves, and heat exchangers using metal-filled epoxy composites and erosion-resistant protective coatings engineered to restore original dimensional tolerances without costly welding.',
    benefits: [
      'Cold-curing rebuilding compounds avoid thermal warping',
      'High resistance to cavitation, abrasion, and aggressive chemicals',
      'Rapid return-to-service curing schedules for critical assets',
    ],
  },
  {
    id: 'assembly',
    label: 'ASSEMBLY',
    icon: 'assembly',
    description:
      'Prevent premature loosening, fluid leaks, and galvanic corrosion with proven threadlockers, flange sealants, and retaining compounds that seal and secure precision mechanical joints under continuous vibration and thermal cycling.',
    benefits: [
      'Uniform load distribution across threaded and press-fit joints',
      'Reliable chemical and pressure sealing for flanged systems',
      'Consistent torque-tension performance during reassembly',
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'expert-1',
    name: 'GUNDERAO HANURKAR',
    role: 'Head of Adhesives & Tooling',
    bio: 'My name is Gunderao Hanurkar and I am your contact for electro potting compounds, as well as composites & tooling materials.',
    specialty: 'Electro potting compounds, composites & tooling materials',
    image: '/assets/images/team-member.jpg',
    email: 'info@siddhivinayakind80.com',
    phone: '+91 98245 48916',
  },
  {
    id: 'expert-2',
    name: 'GUNDERAO HANURKAR',
    role: 'Technical Specialist — Composites',
    bio: 'My name is Gunderao Hanurkar and I am your contact for electro potting compounds, as well as composites & tooling materials.',
    specialty: 'Structural epoxy & polyurethane bonding systems',
    image: '/assets/images/team-member.jpg',
    email: 'info@siddhivinayakind80.com',
    phone: '+91 98245 48916',
  },
  {
    id: 'expert-3',
    name: 'GUNDERAO HANURKAR',
    role: 'Applications Lead — Polymers',
    bio: 'My name is Gunderao Hanurkar and I am your contact for electro potting compounds, as well as composites & tooling materials.',
    specialty: 'Dyestuff intermediates & specialty additives',
    image: '/assets/images/team-member.jpg',
    email: 'info@siddhivinayakind80.com',
    phone: '+91 98245 48916',
  },
  {
    id: 'expert-4',
    name: 'GUNDERAO HANURKAR',
    role: 'Industrial Solutions Advisor',
    bio: 'My name is Gunderao Hanurkar and I am your contact for electro potting compounds, as well as composites & tooling materials.',
    specialty: 'Water treatment & bulk chemical supply chains',
    image: '/assets/images/team-member.jpg',
    email: 'info@siddhivinayakind80.com',
    phone: '+91 98245 48916',
  },
];

export const CHEMICAL_SPECS: ChemicalSpec[] = [
  {
    id: 'spec-1',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'C10H11NO4S',
    description:
      'Vinyl Sulphone Ester, also known as Acetanilide Parabase, is a key intermediate in the production of reactive dyes.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: '/assets/images/chem-vinyl-sulphone.jpg',
    imageSide: 'left',
  },
  {
    id: 'spec-2',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'C9H11NO5S',
    description:
      'This compound is commonly used in the textile industry to produce dyes that exhibit bright colors, durability, and superior fastness properties.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: '/assets/images/chem-vinyl-sulphone.jpg',
    imageSide: 'right',
  },
  {
    id: 'spec-3',
    title: 'VINYL SULPHONE ESTER (ACETANILIDE PARABASE)',
    formula: 'C10H11NO4S',
    description:
      'Vinyl Sulphone Ester, also known as Acetanilide Parabase, is a key intermediate in the production of reactive dyes.',
    synonyms: '1-AMINO-PHENYL-4, BETA HYDROXY ETHYL, SULPHONE SULPHATE ESTER',
    molecularWeight: '281',
    appearance: 'WHITE TO GREY COLOURED (DRY MATERIAL)',
    image: '/assets/images/chem-vinyl-methoxy.jpg',
    imageSide: 'left',
  },
];

export const PARTNERS: PartnerItem[] = [
  { id: 'basf', name: 'BASF', logo: '/assets/images/partner-basf.jpg', category: 'Chemicals & Additives' },
  { id: 'dow', name: 'Dow', logo: '/assets/images/partner-dow.jpg', category: 'Materials Science' },
  { id: 'dupont', name: 'DuPont', logo: '/assets/images/partner-dupont.jpg', category: 'Specialty Polymers' },
  { id: 'merck', name: 'Merck', logo: '/assets/images/partner-merck.jpg', category: 'Performance Materials' },
  { id: 'henkel', name: 'Henkel', logo: '/assets/images/partner-henkel.jpg', category: 'Adhesives & Surface Tech' },
  { id: 'huntsman', name: 'Huntsman', logo: '/assets/images/partner-huntsman.jpg', category: 'Epoxy & Composites' },
  { id: 'porcher', name: 'Porcher Industries', logo: '/assets/images/partner-porcher.jpg', category: 'Technical Textiles' },
  { id: 'songwon', name: 'Songwon', logo: '/assets/images/partner-songwon.jpg', category: 'Polymer Stabilizers' },
];

export const REGIONS = [
  'India',
  'United States',
  'Germany',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Japan',
  'Other',
];

export const INDUSTRIES = [
  'Automotive & Transportation',
  'Textiles & Dyestuffs',
  'Pharmaceuticals & Life Sciences',
  'Water & Wastewater Treatment',
  'Electrical & Electronics',
  'Aerospace & Composites',
  'Construction & Coatings',
  'Packaging & Plastics',
  'Other',
];

export const COMPANY_DROPDOWN_LINKS = [
  { label: 'Company Overview', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
  { label: 'Technical Specifications', href: '#specifications' },
  { label: 'Our Partners', href: '#partners' },
];

export const FOOTER_USEFUL_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Company', href: '#about' },
  { label: 'Division', href: '#divisions' },
  { label: 'Vendor Registration', href: '#contact' },
  { label: 'SHE Policy', href: '#maintenance' },
  { label: 'Gallery', href: '#services' },
  { label: 'Career', href: '#contact' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_INDUSTRY_LINKS = [
  'Company Overview',
  'Production',
  'SHE Policy',
  'Certificate & Awards',
  'Downloads',
  'Life@Siddhi Vinayak',
];
