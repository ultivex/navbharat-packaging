export const COMPANY_INFO = {
  legalName: 'Navbharat Packaging Industries Pvt. Ltd.',
  shortName: 'Navbharat Packaging',
  established: 1979,
  incorporationDate: 'July 4, 1979',
  cin: 'U21020MH1979PTC021442',
  certification: 'ISO 9001:2015',
  association: 'WICMA Registered Member',
  email: 'npack@navbharatpackaging.com',
  phones: ['+91 9924333797', '+91 9820619519'],
  plantAddress: 'Plot No. A-1, 3807, G.I.D.C. Industrial Estate, Ankleshwar – 393002, Gujarat, India',
  corporateOffice: '202 / 203, Magnum Opus, Shantinagar Industrial Estate, Vakola, Santacruz (East), Mumbai – 400055, Maharashtra, India',
  leadership: [
    { name: 'Vishal Shailesh Choksi', role: 'Managing Director' },
    { name: 'Ami Manish Choksi', role: 'Director' },
    { name: 'Binita Ashish Choksi', role: 'Director' },
  ],
};

export type BoxStyle = 'rsc' | 'fol' | 'interlock' | 'cap' | 'tray';
export type BoardFinish = 'kraft' | 'duplex' | 'waterproof';
export type PlyOption = 3 | 5 | 7 | 9;

export const BOX_STYLE_INFO: Record<BoxStyle, { label: string; desc: string; tag: string }> = {
  rsc: {
    label: 'Universal Export RSC',
    desc: 'Standard slotted export carton engineered for global ocean & air freight.',
    tag: '3 / 5 / 7 / 9 Ply',
  },
  fol: {
    label: 'Full Overlap (FOL)',
    desc: 'Double-thickness overlapping flaps for maximum edge & vertical drop protection.',
    tag: 'Heavy Duty',
  },
  interlock: {
    label: 'Inter-Locking Box',
    desc: 'Die-cut, tool-free self-locking architecture for rapid, tape-free assembly.',
    tag: 'Tool-Free',
  },
  cap: {
    label: 'Separate Cap Box',
    desc: 'Two-piece telescopic sleeve & removable cap for oversized industrial loads.',
    tag: '2-Piece Telescopic',
  },
  tray: {
    label: 'Corrugated Tray',
    desc: '2-Ply & 3-Ply open-top rigid trays for beverage, FMCG & shelf display.',
    tag: '2-Ply / 3-Ply',
  },
};

export const LAB_INSTRUMENTS = [
  { name: 'Bursting Strength (B.S.) Tester', metric: 'Up to 60 kg/cm²' },
  { name: 'Edge Crush Test (ECT) Machine', metric: 'Up to 26 kN/m' },
  { name: 'Digital Moisture Test Machine', metric: '6% – 8% Target' },
  { name: 'Precision GSM Test Scales', metric: '380 – 1850 GSM' },
  { name: 'Gum Viscosity Tester', metric: 'Zero-Delamination' },
  { name: 'Calibrated Digital Weighing', metric: 'Lot-Certified' },
];

export const INDUSTRIES = [
  'Pharmaceuticals',
  'FMCG',
  'Food & Beverages',
  'Processed Foods',
  'Electronics',
  'Paints & Coatings',
  'Automotives',
];

export const CHAPTERS = [
  { id: 'heritage', label: '01 Legacy', title: 'Since 1979' },
  { id: 'anatomy', label: '02 Dual Flute', title: 'AB-BB Anatomy' },
  { id: 'configurator', label: '03 3D Studio', title: 'Box Configurator' },
  { id: 'lab', label: '04 Zero Defect', title: 'Testing Lab' },
  { id: 'sustainability', label: '05 ESG', title: 'Zero-Discharge' },
  { id: 'rfq', label: '06 Quote', title: 'Partner & RFQ' },
];
