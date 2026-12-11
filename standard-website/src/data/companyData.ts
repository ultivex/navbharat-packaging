export interface ProductItem {
  id: string;
  name: string;
  image: string;
  category: 'Export & Heavy-Duty' | 'Specialty & Custom' | 'Boards & Trays';
  plyOptions: string[];
  fluteOptions: string;
  summary: string;
  highlights: string[];
  applications: string;
}

export interface LabInstrument {
  id: string;
  name: string;
  code: string;
  purpose: string;
  standard: string;
}

export const COMPANY_INFO = {
  legalName: 'Navbharat Packaging Industries Pvt. Ltd.',
  shortName: 'Navbharat Packaging',
  tagline: 'Engineered Corrugated Packaging. Zero-Defect Precision Since 1979.',
  established: 1979,
  incorporationDate: 'July 4, 1979',
  cin: 'U21020MH1979PTC021442',
  certification: 'ISO 9001:2015',
  association: 'WICMA Registered Member',
  email: 'npack@navbharatpackaging.com',
  phones: ['+91 9924333797', '+91 9820619519'],
  website: 'https://www.navbharatpackaging.com',
  plantAddress: 'Plot No. A-1, 3807, G.I.D.C. Industrial Estate, Ankleshwar – 393002, Gujarat, India',
  corporateOffice: '202 / 203, Magnum Opus, Shantinagar Industrial Estate, Vakola, Santacruz (East), Mumbai – 400055, Maharashtra, India',
  leadership: [
    { name: 'Vishal Shailesh Choksi', role: 'Managing Director' },
    { name: 'Ami Manish Choksi', role: 'Director' },
    { name: 'Binita Ashish Choksi', role: 'Director' },
  ],
};

export const PLY_SPECS = [
  {
    ply: '3-Ply',
    title: 'Single Wall Standard',
    layers: '2 Liners + 1 Fluted Medium',
    typicalGsm: '380 – 520 GSM',
    ectRange: '4.5 – 6.8 kN/m',
    burstRange: '12 – 18 kg/cm²',
    bestFor: 'Lightweight FMCG, Pharma cartons, E-commerce & Retail inner shippers',
  },
  {
    ply: '5-Ply (AB-BB)',
    title: 'Dual Flute Heavy-Duty',
    layers: '3 Liners + 2 Fluted Mediums (AB / BB)',
    typicalGsm: '680 – 920 GSM',
    ectRange: '8.5 – 12.4 kN/m',
    burstRange: '22 – 32 kg/cm²',
    bestFor: 'Export consignments, Glassware, Paints, Processed Foods & High-stack warehousing',
  },
  {
    ply: '7-Ply',
    title: 'Triple Wall Industrial',
    layers: '4 Liners + 3 Fluted Mediums',
    typicalGsm: '1050 – 1400 GSM',
    ectRange: '14.0 – 19.5 kN/m',
    burstRange: '34 – 45 kg/cm²',
    bestFor: 'Automotive components, Bulk chemical drums, Heavy machinery & Ocean freight',
  },
  {
    ply: '9-Ply',
    title: 'Ultra Heavy-Duty Export',
    layers: '5 Liners + 4 Fluted Mediums',
    typicalGsm: '1450 – 1850+ GSM',
    ectRange: '20.0 – 26.0 kN/m',
    burstRange: '46 – 60+ kg/cm²',
    bestFor: 'Extreme load-bearing industrial exports, Timber-replacement crating',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'universal-export',
    name: 'Universal Export Quality Corrugated Boxes',
    image: '/images/box1_1.jpg',
    category: 'Export & Heavy-Duty',
    plyOptions: ['3-Ply', '5-Ply', '7-Ply', '9-Ply'],
    fluteOptions: 'A, B, AB-BB Dual Flute',
    summary: 'Precision-engineered RSC cartons built to survive multi-modal ocean, air, and road transit with high stacking compression.',
    highlights: ['High ECT & Bursting Strength', 'Moisture-controlled kraft liners', 'Custom lot-certified testing'],
    applications: 'Global Exports, Pharma Bulk, FMCG Master Cartons',
  },
  {
    id: 'ab-flute-boards',
    name: 'A-B Flute (Broad & Narrow) Boards & Boxes',
    image: '/images/boxbox2-1024x653.jpg',
    category: 'Boards & Trays',
    plyOptions: ['5-Ply', '7-Ply'],
    fluteOptions: 'A-Flute (Broad) + B-Flute (Narrow)',
    summary: 'Produced on our fully automatic 5-ply dual-flute machine, combining A-flute cushioning with B-flute puncture rigidity.',
    highlights: ['Superior crush resistance', 'Dual-arch shock absorption', 'Flat, warp-free board profile'],
    applications: 'Fragile Electronics, Automotive Spares, Industrial Components',
  },
  {
    id: 'duplex-boxes',
    name: 'Duplex Corrugated Boxes',
    image: '/images/boxbox3_3-1024x653.jpg',
    category: 'Specialty & Custom',
    plyOptions: ['3-Ply', '5-Ply'],
    fluteOptions: 'B-Flute / E-B / Fine Kraft',
    summary: 'Structural corrugated strength paired with a smooth, high-finish outer surface engineered for crisp multi-color flexo printing.',
    highlights: ['Retail-ready shelf appeal', 'Multi-color flexo slotter finish', 'Consistent ink adhesion'],
    applications: 'FMCG, Food & Beverages, Consumer Electronics',
  },
  {
    id: 'interlocking-boxes',
    name: 'Inter-Locking Corrugated Boxes',
    image: '/images/New-Project.jpg',
    category: 'Specialty & Custom',
    plyOptions: ['3-Ply', '5-Ply'],
    fluteOptions: 'B-Flute / AB Dual Flute',
    summary: 'Die-cut, tool-free self-locking architecture that speeds up packing lines while eliminating excess tape or strapping.',
    highlights: ['Tool-free rapid assembly', 'Tamper-evident fold geometry', 'Zero plastic tape option'],
    applications: 'Pharma Distribution, E-Commerce, High-Speed Packing Lines',
  },
  {
    id: 'corrugated-trays',
    name: '2-Ply & 3-Ply Corrugated Trays',
    image: '/images/serve2_2-1024x653.jpg',
    category: 'Boards & Trays',
    plyOptions: ['2-Ply', '3-Ply'],
    fluteOptions: 'A-Flute / B-Flute',
    summary: 'Open-top, high-rigidity display and transit trays engineered for automated shrink-free palletization and shelf display.',
    highlights: ['Clean die-cut edges', 'Uniform stacking corners', '100% recyclable kraft'],
    applications: 'Beverage Cans, Bottled Condiments, Processed Foods',
  },
  {
    id: 'separate-caps',
    name: 'Corrugated Boxes with Separate Caps',
    image: '/images/serve3_-1024x653.jpg',
    category: 'Export & Heavy-Duty',
    plyOptions: ['5-Ply', '7-Ply', '9-Ply'],
    fluteOptions: 'AB-BB Dual / Triple Wall',
    summary: 'Two-piece telescopic design featuring a heavy-duty base sleeve and reinforced removable cap for oversized or variable-height loads.',
    highlights: ['Easy top-loading access', 'Double-wall side reinforcement', 'Custom height flexibility'],
    applications: 'Paints & Coatings, Bulk Hardware, Heavy Machinery Parts',
  },
  {
    id: 'full-overlap',
    name: 'Full Overlap Corrugated Boxes (FOL)',
    image: '/images/serve6_6-1024x653.jpg',
    category: 'Export & Heavy-Duty',
    plyOptions: ['5-Ply', '7-Ply'],
    fluteOptions: 'A-Flute / AB-BB Dual Flute',
    summary: 'Outer flaps extend completely across the top and bottom, creating double-thickness protection against edge drops and stacking shear.',
    highlights: ['2x top & bottom impact resistance', 'Ideal for heavy narrow loads', 'Superior staple/glue hold'],
    applications: 'Paints, Metal Parts, Heavy Liquid Containers',
  },
  {
    id: 'water-repellent',
    name: 'Water-Repellent Heavy-Duty Boxes',
    image: '/images/serve7-1024x653.jpg',
    category: 'Specialty & Custom',
    plyOptions: ['5-Ply', '7-Ply'],
    fluteOptions: 'AB-BB Dual Flute',
    summary: 'Specially treated kraft liners engineered to resist humid coastal transit, monsoon warehousing, and cold-chain condensation.',
    highlights: ['High Cobb moisture resistance', 'Retains ECT in humid transit', 'Plastic-free barrier treatment'],
    applications: 'Cold-Chain Food, Coastal Exports, Chemical Drums',
  },
];

export const LAB_INSTRUMENTS: LabInstrument[] = [
  {
    id: 'bs-tester',
    name: 'Bursting Strength (B.S.) Tester',
    code: 'QC-01',
    purpose: 'Measures hydraulic diaphragm rupture pressure (kg/cm²) of liners and finished corrugated boards.',
    standard: 'IS 1060 / TAPPI T810',
  },
  {
    id: 'ect-machine',
    name: 'Edge Crush Test (ECT) Machine',
    code: 'QC-02',
    purpose: 'Quantifies vertical edgewise compression strength to predict real-world pallet stacking capacity.',
    standard: 'TAPPI T811 / ISO 3037',
  },
  {
    id: 'moisture-meter',
    name: 'Digital Moisture Test Machine',
    code: 'QC-03',
    purpose: 'Verifies optimal paper moisture (6–8%) before corrugation to prevent warping and delamination.',
    standard: 'In-Line & Incoming QC',
  },
  {
    id: 'gsm-scales',
    name: 'Precision GSM Test Scales',
    code: 'QC-04',
    purpose: 'Validates exact basis weight (g/m²) of every incoming kraft and duplex paper reel.',
    standard: 'IS 1060 Part-1',
  },
  {
    id: 'gum-viscosity',
    name: 'Gum Viscosity Tester',
    code: 'QC-05',
    purpose: 'Controls starch adhesive flow and gelatinization temperature for permanent flute-to-liner bonding.',
    standard: 'Zero-Delamination Check',
  },
  {
    id: 'digital-weighing',
    name: 'Calibrated Digital Weighing Scales',
    code: 'QC-06',
    purpose: 'Confirms finished carton weight consistency across every production batch before dispatch.',
    standard: 'Lot Certificate Issued',
  },
];

export const INDUSTRIES = [
  { name: 'Pharmaceuticals', detail: 'Tamper-evident, moisture-controlled master shippers for APIs & formulations.' },
  { name: 'FMCG & Retail', detail: 'High-speed packing line cartons & vibrant multi-color flexo printed boxes.' },
  { name: 'Food & Beverages', detail: 'Clean, plastic-free 100% recyclable trays & hygienic transit cartons.' },
  { name: 'Processed Foods', detail: 'Water-repellent & high-ECT cartons engineered for cold-chain & export.' },
  { name: 'Electronics', detail: 'A-B dual flute shock-absorbing corrugated cushioning & rigid boards.' },
  { name: 'Paints & Coatings', detail: 'Full-overlap (FOL) & 7-ply heavy-duty boxes for high-density pails & tins.' },
  { name: 'Automotives', detail: '7-ply & 9-ply triple-wall export boxes for heavy machined components.' },
];
