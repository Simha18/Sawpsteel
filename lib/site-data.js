export const siteNavigation = {
  about: [
    { label: 'About us', href: '/about' },
    { label: 'Management', href: '/management' },
    { label: 'CSR', href: '/csr' },
  ],
  products: [
    { label: 'M S Wire', href: '/msproducts' },
    { label: 'Wire Nails', href: '/nails' },
    { label: 'Prestressed Concrete Wire', href: '/highcarbonwire' },
    { label: 'Galvanized Wires', href: '/galvanizewire' },
  ],
  resources: [
    { label: 'Brochure', href: '/brochure' },
    { label: 'Quality Policies', href: '/quality' },
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Certificates', href: '/certificates' },
  ],
};

export const products = [
  {
    slug: 'msproducts',
    route: '/msproducts',
    number: '01',
    category: 'Binding & gauge wire',
    name: 'M S Wire',
    shortName: 'MS Wire',
    description:
      'Binding wire and mild steel gauge wires for construction, fabrication and industrial applications.',
    detail:
      'SAWP Steel manufactures binding wire and gauge wires for applications including construction binding, electrodes, meshes, cement pipes, barbed wire, nails and welding rods. Share your size, grade and end use with the sales team to confirm a suitable specification.',
    visual: 'visual-ms',
    image: '/images/product-3.jpg',
    imageAlt: 'Coil of mild steel binding wire',
    audiences: ['Construction', 'Manufacturing'],
    label: 'MS / LOW CARBON',
    specs: [
      ['Binding wire', '0.9 mm; 20 gauge'],
      ['Gauge wires', '6g, 8g, 10g, 12g, 14g, 16g, 18g'],
      ['Other listed sizes', '1.2 mm, 1.4 mm, 1.6 mm, 2.6 mm, 3.15 mm, 4 mm'],
      ['Listed monthly capacity', 'Binding wire: 1,000 MT; gauge wire: 500 MT'],
      ['Raw material', 'MS wire rod coils; SAE 1008 grades listed on the current product information'],
    ],
    applications: ['Construction binding', 'Electrodes', 'Weld mesh', 'Cement pipes', 'Barbed wire', 'Nail production'],
  },
  {
    slug: 'highcarbonwire',
    route: '/highcarbonwire',
    number: '02',
    category: 'Prestressed concrete',
    name: 'Prestressed Concrete Wire',
    shortName: 'Prestressed Concrete Wire',
    description:
      'High-carbon prestressed wire products for concrete applications, including indented wire and strand.',
    detail:
      'SAWP Steel lists high-carbon wire products for prestressed concrete applications, including indented wire for electrical poles and Hume pipes and three-ply PC strand wire for railway concrete sleepers. Confirm current standards, certification and dimensions with our sales team before ordering.',
    visual: 'visual-pc',
    image: '/images/product-4.jpg',
    imageAlt: 'Industrial coils of high-carbon steel wire',
    audiences: ['Construction', 'Manufacturing'],
    label: 'HIGH CARBON / PC',
    specs: [
      ['4 mm indented wire', 'For electrical poles and Hume pipes; IS 6003:2010 listed'],
      ['3-ply 3 mm PC strand wire', 'For railway concrete sleepers; IS 6006:2014 listed'],
      ['Listed monthly capacity', '500 MT for each listed product'],
      ['Listed raw material', '7 mm high-carbon PC115 wire rod coils'],
      ['Material properties listed', 'UTS 112 kg/mm²; elongation 12%; reduction of area 30%'],
    ],
    applications: ['Prestressed concrete', 'Electrical poles', 'Hume pipes', 'Railway sleepers', 'Precast construction'],
  },
  {
    slug: 'galvanizewire',
    route: '/galvanizewire',
    number: '03',
    category: 'Protective wire products',
    name: 'Galvanized Wires',
    shortName: 'Galvanized Wires',
    description:
      'Commercial-grade galvanized wire in listed diameters for industrial and construction requirements.',
    detail:
      'SAWP Steel lists commercial-grade galvanized wire in several diameters. Tell us the required diameter, coating or finish, application and order quantity so the team can confirm the current product specification and availability.',
    visual: 'visual-galv',
    image: '/images/product-5.jpg',
    imageAlt: 'Bright galvanized steel wire coil',
    audiences: ['Construction', 'Manufacturing'],
    label: 'GALVANIZED',
    specs: [
      ['Listed diameters', '1.63 mm, 2.03 mm, 2.50 mm, 2.64 mm and 3.00 mm'],
      ['Product grade', 'Commercial grade, as listed on the current website'],
      ['Availability', 'Confirm current sizes, coating details and order quantities with sales'],
    ],
    applications: ['General industrial use', 'Construction', 'Wire fabrication'],
  },
  {
    slug: 'nails',
    route: '/nails',
    number: '04',
    category: 'Fastening solutions',
    name: 'Wire Nails',
    shortName: 'Wire Nails',
    description:
      'Wire nails for construction and industrial use. Ask about nail type, dimensions, finish and packing.',
    detail:
      'SAWP Steel offers wire nail categories including coiled nails, plastic collated nails and screw nails. Product descriptions on the current website list different shank types and surface treatments. Contact sales to confirm available sizes, collation, finish, packaging and export requirements.',
    visual: 'visual-nails',
    image: '/images/product-1.jpg',
    imageAlt: 'Collated steel wire nails ready for construction use',
    audiences: ['Construction', 'Export'],
    specs: [
      ['Types', 'Coiled smooth shank, ring shank, screw nails and plastic collated nails'],
      ['Listed lengths', '1 in, 1.5 in, 2 in, 2.5 in, 3 in, 3.5 in and 4 in'],
      ['Surface treatments listed', 'Bright, electro galvanized, hot dipped galvanized and phosphate coated (varies by type)'],
      ['Listed monthly capacity', '500 MT'],
      ['Listed raw material', '5.5 mm SAE 1008 MS wire rod coils'],
    ],
    applications: ['Framing', 'Construction', 'Pallets and packaging', 'Industrial fastening'],
  },
];

export const companyFacts = [
  ['1995', 'Company incorporated'],
  ['18,000 TPA', 'Binding wire and high-carbon wire capacity listed in company history'],
  ['5,400 TPA', 'Wire nail facility capacity listed in company history'],
  ['Visakhapatnam region', 'Andhra Pradesh, India'],
];

export const companyAddress =
  'Sy No: 88/2, Relligawaramma Peta, L. Kota Mandal, Vizianagaram District, Andhra Pradesh, India.';
