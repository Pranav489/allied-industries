// /lib/data.js — Single source of truth for Allied Industries (Nashik)
// All content, images, and data managed here.

// ─── COMPANY ────────────────────────────────────────────────────────────────
export const company = {
  name: 'Allied Industries',
  city: 'Nashik',
  fullName: 'Allied Industries (Nashik)',
  tagline: 'Precision Engineered. Globally Trusted.',
  heroTagline: 'Manufacturing Precision at',
  heroTaglineAccent: 'Micron Level',
  subTagline:
    'Among the foremost manufacturers, service providers and exporters of precision engineering components — CNC machined parts, tyre molds, and precision shafts since 2004.',
  founded: 2004,
  founder: 'Mr. Sateesh Pol',
  contactPerson: 'Aniket Pol',
  contactPersonTitle: 'Partner',
  legalStructure: 'Partnership',
  employees: '26–50',
  turnover: '₹1.5–5 Crore',
  gst: '27AAKFA0383L1Z9',
  iec: '0304012203',
  gstYear: 2017,
  nature: 'Manufacturer, Service Provider & Exporter',
  address: {
    line1: 'F36, MIDC Ambad',
    city: 'Nashik',
    state: 'Maharashtra',
    pin: '422010',
    country: 'India',
    full: 'F36, MIDC Ambad, Nashik, Maharashtra – 422010, India',
    mapUrl: 'https://maps.google.com?q=19.95305230,73.72753750',
    lat: 19.95305230,
    lng: 73.72753750,
  },
  contact: {
    email: 'info@alliedindustries.net',
    phone: '+91 80478 51805',
    phoneRaw: '+918047851805',
  },
  social: {
    facebook: 'https://www.facebook.com/sharer.php?u=https://www.alliedindustries.net/',
    twitter: 'https://twitter.com/share?url=https://www.alliedindustries.net/',
    linkedin: 'https://www.linkedin.com/cws/share?url=https://www.alliedindustries.net/',
    website: 'https://www.alliedindustries.net',
  },
  logo: 'https://2.imimg.com/data2/HN/PU/MY-1246724/allied-industries-logo-120x120.jpg',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.5!2d73.7245!3d19.9530!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeba3!2sMIDC+Ambad%2C+Nashik!5e0!3m2!1sen!2sin!4v1700000000000',
};

// ─── HERO SLIDES ────────────────────────────────────────────────────────────
export const heroSlides = [
  {
    id: 1,
    type: 'video',
    videoId: 'aTFafLIuhiQ', // YouTube — Automobile Tyre Mold
    title: 'Precision Tyre Mold',
    titleAccent: 'Manufacturing',
    subtitle: 'EDM-machined automobile and OTR giant segment tyre molds — Ra 0.4µm surface finish, supplied to global tyre manufacturers.',
    badge: 'EDM Technology',
    cta1: { label: 'View Portfolio', href: '/portfolio' },
    cta2: { label: 'Request Quote', href: '/contact' },
    stat: { value: 'Ra 0.4µm', label: 'Surface Finish' },
  },
  {
    id: 2,
    type: 'video',
    videoId: '0whck8iNWwE', // YouTube — Giant Segment Tyre Mold
    title: 'Giant OTR Segment',
    titleAccent: 'Tyre Molds',
    subtitle: 'VTL + EDM combination for mining and construction Off-The-Road tyre molds. Segment diameters up to 2000mm.',
    badge: 'VTL + EDM',
    cta1: { label: 'Explore Services', href: '/services' },
    cta2: { label: 'Get in Touch', href: '/contact' },
    stat: { value: '2000mm', label: 'Max Diameter' },
  },
  {
    id: 3,
    type: 'image',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345065276/OR/PL/AU/1246724/5-axis-machining-services-500x500.jpeg',
    title: '5-Axis CNC',
    titleAccent: 'Machining',
    subtitle: 'Simultaneous 5-axis machining for complex components in a single setup. Reduced lead time, better accuracy.',
    badge: '5-Axis CNC',
    cta1: { label: 'Our Services', href: '/services' },
    cta2: { label: 'Contact Us', href: '/contact' },
    stat: { value: '±0.005mm', label: 'Tolerance' },
  },
  {
    id: 4,
    type: 'image',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347611633/ST/YQ/OT/1246724/precision-machined-shaft-500x500.jpg',
    title: 'Precision Shaft',
    titleAccent: 'Manufacturing',
    subtitle: 'Ground stainless steel shafts for pumps, compressors, and mechanical seals. SS304/316/416, tolerance h6, CMM verified.',
    badge: 'SS Shafts',
    cta1: { label: 'View Products', href: '/portfolio' },
    cta2: { label: 'Request Sample', href: '/contact' },
    stat: { value: 'h6', label: 'Ground Tolerance' },
  },
];

// ─── STATS ──────────────────────────────────────────────────────────────────
export const stats = [
  { value: 20, suffix: '+', label: 'Years of Excellence', mono: false },
  { value: 0.5, suffix: 'µ', label: 'Precision Accuracy', mono: true },
  { value: 4, suffix: '+', label: 'Export Countries', mono: false },
  { value: 50, suffix: '', label: 'Skilled Team Members', mono: false },
  { value: 500, suffix: '+', label: 'Products Delivered', mono: false },
  { value: 100, suffix: '%', label: 'CMM Verified Batches', mono: false },
];

// ─── EXPORT MARKETS ─────────────────────────────────────────────────────────
export const exportMarkets = [
  { country: 'United Kingdom', code: 'GB', flag: '🇬🇧', since: '2008' },
  { country: 'France', code: 'FR', flag: '🇫🇷', since: '2010' },
  { country: 'Canada', code: 'CA', flag: '🇨🇦', since: '2015' },
  { country: 'United States', code: 'US', flag: '🇺🇸', since: '2019' },
];

// ─── INDUSTRIES ─────────────────────────────────────────────────────────────
export const industries = [
  { name: 'Pumps & Fluid Systems', icon: 'Droplets' },
  { name: 'Compressors', icon: 'Wind' },
  { name: 'Mechanical Seals', icon: 'Shield' },
  { name: 'Machine Building', icon: 'Settings' },
  { name: 'Electro-mechanical Equipment', icon: 'Zap' },
  { name: 'Automobile / Tyre Industry', icon: 'Car' },
];

// ─── MATERIALS ──────────────────────────────────────────────────────────────
export const materials = [
  { name: 'High-grade Steel', spec: 'EN8, EN31, EN36', color: '#1e3a8a' },
  { name: 'Stainless Steel', spec: 'SS 304 / 316 / 416', color: '#1d4ed8' },
  { name: 'Aluminum Alloys', spec: 'AA 6061 / 7075', color: '#0ea5e9' },
  { name: 'Mild Steel', spec: 'IS 2062, IS 226', color: '#0284c7' },
  { name: 'Tool Steel', spec: 'P20, H13, D2', color: '#1e293b' },
];

// ─── SERVICES ───────────────────────────────────────────────────────────────
export const services = [
  {
    id: 'cnc-turning',
    title: 'CNC Turning Components',
    icon: 'Settings',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345073954/MY/XJ/LQ/1246724/precision-turned-components-250x250.jpeg',
    shortDesc: 'High-precision turned parts on multi-axis CNC lathes for complex geometries and tight tolerances down to ±0.005mm.',
    description:
      'Our CNC turning division operates state-of-the-art multi-axis lathes capable of producing round, cylindrical, and complex-profile components with tolerances as tight as ±0.005mm. From simple bush and pin components to complex multi-diameter shafts with threads, keyways, and turned profiles — we handle it all in a single setup, minimizing error and lead time.',
    longDesc: `Allied Industries has invested in the best CNC turning centres available for the precision engineering market. Our turning cells handle diameters from 5mm up to 500mm and lengths up to 2,000mm in a single chucking operation.

Our CNC turning services are used by pump manufacturers, compressor OEMs, mechanical seal companies, and electro-mechanical equipment builders across India and globally. We supply both prototype quantities (1 piece) and production batches (10,000+ pieces) with equal attention to dimensional accuracy and surface finish.

Every turned component undergoes:
• First Article Inspection (FAI) before production run begins
• In-process gauging at key stages during turning
• Final CMM verification with full dimensional report
• Visual and surface finish inspection before packing`,
    capabilities: [
      'Diameter range: 5mm – 500mm',
      'Length: up to 2,000mm',
      'Tolerance: ±0.005mm (±5µm)',
      'Surface finish: Ra 0.4µm to Ra 3.2µm',
      'Materials: Steel, SS, Aluminum, Brass, Bronze',
      'Batch sizes: 1 to 10,000+ pieces',
      'Single-piece flow and mass production',
      'Full dimensional report per batch',
    ],
    products: ['Precision Shafts', 'Bushes & Sleeves', 'Pins & Studs', 'Stepped Components', 'Threaded Components'],
  },
  {
    id: 'vmc-machining',
    title: 'VMC Machined Components',
    icon: 'Cpu',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347649996/FR/DL/KA/1246724/vmc-machined-components-500x500.jpeg',
    shortDesc: 'Vertical Machining Centre operations for prismatic parts, housings, brackets, and complex profiles in single setups.',
    description:
      'Our Vertical Machining Centres (VMC) are equipped for high-speed milling, drilling, boring, tapping, and contouring operations on prismatic and flat components. With large work envelopes and rigid machine structures, we produce complex housings, brackets, plates, and manifolds that require multiple faces to be machined — all done in minimal setups to maintain geometric accuracy.',
    longDesc: `VMC machining at Allied Industries covers a wide range of component types used in the pump, compressor, and mechanical seal industries. Our machines feature automatic tool changers with 24+ tool positions, enabling complex multi-operation work without operator intervention.

Typical VMC applications include:
• Pump housing bodies with bore, face, and port machining
• Seal housings with precision bore and face tolerances
• Compressor valve plates and cylinder blocks
• Industrial bracket and structural components
• Gear blanks and coupling halves

We maintain strict fixture and workholding design processes to ensure datum consistency across multiple setups on large or complex components.`,
    capabilities: [
      'Table size: up to 1000×500mm',
      'Spindle speed: up to 12,000 RPM',
      'Tolerance: ±0.01mm',
      '3-axis and 4-axis simultaneous',
      'Auto Tool Changer (24 tools)',
      'Coolant through spindle',
      'Materials: Steel, SS, Aluminum, Cast Iron',
      'Rapid prototyping to production',
    ],
    products: ['Pump Housings', 'Valve Bodies', 'Bearing Housings', 'Gear Blanks', 'Manifolds'],
  },
  {
    id: '5-axis-machining',
    title: '5-Axis Machining Services',
    icon: 'Layers',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345065276/OR/PL/AU/1246724/5-axis-machining-services-500x500.jpeg',
    shortDesc: 'Complex, multi-face components machined in a single setup using full simultaneous 5-axis motion.',
    description:
      'Five-axis simultaneous machining is the pinnacle of CNC precision. Allied Industries invested in 5-axis capability specifically to serve OEM clients requiring complex sculptured surfaces, impeller geometries, and turbine blade profiles that cannot be achieved with conventional 3-axis or even 4-axis equipment.',
    longDesc: `The key advantage of 5-axis machining is the ability to approach a workpiece from virtually any angle in a single setup. This eliminates multiple setups that each introduce cumulative error — resulting in parts that are both more accurate and faster to produce.

Applications at Allied Industries include:
• Tyre mold electrode manufacturing (for subsequent EDM)
• Complex impeller and pump vane geometries
• Aerospace-type structural brackets (for Indian aerospace suppliers)
• Medical device components requiring complex profiles
• Gear cutting and profile grinding preparation

Our 5-axis machines are programmed by experienced CAM engineers using Mastercam and Siemens NX software, with collision simulation run before any physical machining begins. This eliminates machine crashes and protects expensive workpieces.`,
    capabilities: [
      'Simultaneous 5-axis motion (A, B, C axes)',
      'Complex sculptured surface machining',
      'Single-setup from multiple faces',
      'Reduces fixturing to zero for many parts',
      'Better accuracy: no re-fixturing error',
      'CAM: Mastercam, Siemens NX',
      'Suitable for: impellers, molds, blades, housings',
      'Tolerances: ±0.01mm on complex profiles',
    ],
    products: ['Impellers', 'Turbine Blades', 'Complex Housings', 'Aerospace Brackets', 'EDM Electrodes'],
  },
  {
    id: 'vtl-job-work',
    title: 'VTL Job Work',
    icon: 'RefreshCw',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347650800/KM/LD/UM/1246724/precision-machined-components-500x500.jpeg',
    shortDesc: 'Vertical Turret Lathe operations for large-diameter, heavy components beyond standard lathe capacity.',
    description:
      'Vertical Turret Lathes (VTL) handle large-diameter, heavy workpieces that cannot be chucked on standard horizontal lathes. Allied Industries offers VTL job work both for its own internal manufacturing workflow and for external clients requiring large-format turning services.',
    longDesc: `Our VTL is the backbone of our giant OTR tyre mold manufacturing process. With chuck diameters accommodating workpieces up to 1000mm in diameter and capable of handling components weighing up to 2 tonnes, the VTL enables us to take on work that most precision shops in the Nashik region cannot accommodate.

External VTL job work clients include:
• Foundries requiring turning of cast iron blanks
• Heavy engineering firms needing ring and disc turning
• Mining equipment suppliers requiring large shaft and sleeve profiles
• Tyre manufacturers requiring mold base rings

Our VTL operators are experienced in large-component fixturing, balancing, and maintaining concentricity on multi-diameter turned profiles on heavy workpieces.`,
    capabilities: [
      'Chuck diameter: up to 1,000mm',
      'Component weight: up to 2 tonnes',
      'Height of cut: up to 800mm',
      'Internal and external turning',
      'Facing, boring, and profiling',
      'Job work for external clients',
      'Materials: CI, Steel, SS, Inconel',
      'Roughing and finishing operations',
    ],
    products: ['Large Rings', 'Flanges', 'Disc Components', 'Mold Bases', 'Heavy Shafts'],
  },
  {
    id: 'edm-tyre-molds',
    title: 'EDM for Tyre Molds',
    icon: 'Zap',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345081518/LC/FS/UC/1246724/automobile-tyre-moulds-500x500.jpeg',
    shortDesc: 'Electrical Discharge Machining for precision tyre mold cavities — automobile and giant OTR segment molds.',
    description:
      'Electrical Discharge Machining (EDM) is the defining technology for tyre mold manufacturing. Allied Industries operates both sinker EDM and wire EDM machines to produce tyre mold segments with the complex tread geometries and fine surface finishes demanded by global tyre manufacturers.',
    longDesc: `Allied Industries supplies complete tyre mold segments to automobile tyre and OTR tyre manufacturers. Our EDM process flow:

1. Raw steel blank procurement (P20, H13 grade tool steel)
2. Rough machining on VMC or VTL to within 0.3mm
3. Graphite electrode manufacture on 5-axis CNC
4. Sinker EDM — tread cavity formation (Ra 0.8µm)
5. Wire EDM — segment profile, parting surfaces (±0.01mm)
6. Finish EDM — final surface (Ra 0.4µm)
7. CMM inspection — all critical dimensions verified
8. Pressure/fit testing on assembly fixture

Products manufactured:
• Automobile tyre molds (Radial, Bias types)
• Two-wheeler tyre molds
• Giant OTR segment tyre molds (mining, construction)
• MS Tyre Molds for general applications
• Polished and chrome-treated tyre molds`,
    capabilities: [
      'Sinker EDM — tread cavities, Ra 0.4µm',
      'Wire EDM — profiles, ±0.01mm',
      'Segment size: up to 2000mm diameter',
      'Materials: P20, H13, EN series steels',
      'Electrode material: Graphite, Copper',
      'Automobile + OTR tyre molds',
      'MS, SS, Polished mold variants',
      'Complete CMM inspection report',
    ],
    products: ['Automobile Tyre Molds', 'OTR Segment Molds', 'Two-Wheeler Molds', 'MS Tyre Molds', 'Polished Molds'],
  },
  {
    id: 'precision-shafts',
    title: 'Precision Shaft Manufacturing',
    icon: 'Minus',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347611633/ST/YQ/OT/1246724/precision-machined-shaft-500x500.jpg',
    shortDesc: 'Stainless steel and alloy steel shafts ground to h6 tolerance for pumps, compressors, and mechanical seals.',
    description:
      'Precision shafts are a flagship product line at Allied Industries. We manufacture shafts in stainless steel (SS304, SS316, SS416) and alloy steel grades, ground to h6/g6 tolerances, for use in pumps, compressors, agitators, and mechanical seal assemblies supplied to global OEMs.',
    longDesc: `Our shaft manufacturing process:

1. Bar stock selection and MTR verification (SAIL, Viraj, Venus)
2. Rough turning on CNC lathe — diameter +0.3mm
3. Stress relief heat treatment (for critical grades)
4. Semi-finish turning — +0.05mm on critical diameters
5. Cylindrical grinding — final h6/g6 tolerance
6. Thread milling, keyway milling (if required)
7. CMM inspection — full dimensional report
8. Surface finish measurement — Ra verified

Export shaft orders go to UK and France for pump manufacturers and mechanical seal companies. Every shaft is individually packaged in protective foam to prevent damage in transit.

Available variants:
• SS Precision Machined Shafts (SS304/316/416)
• High Precision Machined Shafts (±0.002mm)
• MS Flange Shafts (integrated flange + shaft)
• Machine Shafts for gearbox applications`,
    capabilities: [
      'Diameter: 10mm – 250mm',
      'Length: up to 3,000mm',
      'Tolerance: h6/g6 (±0.009mm)',
      'Surface finish: Ra 0.4µm – Ra 0.8µm',
      'Materials: SS304, SS316, SS416, EN8, EN24, EN36',
      'Cylindrical grinding capability',
      'Thread and keyway machining',
      'Individual CMM reports',
    ],
    products: ['SS Precision Shafts', 'Flange Shafts', 'Machine Shafts', 'High Precision Shafts', 'MS Shafts'],
  },
  {
    id: 'repairing-services',
    title: 'Repairing Services',
    icon: 'Wrench',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347716515/BU/YZ/RN/1246724/precision-machining-services-500x500.jpeg',
    shortDesc: 'In-house repair of worn shafts, tyre mold cavities, flanges, and precision assemblies back to original specification.',
    description:
      'Beyond new manufacturing, Allied Industries offers comprehensive repair services for worn, damaged, or out-of-tolerance precision components. Our repairing services restore components to original engineering specification, often at a fraction of new-part replacement cost.',
    longDesc: `Repairing services at Allied Industries cover:

Shaft Repair:
• Shaft regrinding (undersized shafts built up by metallizing, then reground to spec)
• Keyway repair and re-cutting
• Thread repair by re-machining
• Shaft straightening (for distorted shafts under 80mm diameter)

Tyre Mold Repair:
• Cavity repair by welding and EDM re-machining
• Vent hole re-drilling
• Parting surface refacing
• Split line repair

Mechanical Component Repair:
• Flange and coupling face refacing
• Housing bore re-machining (line boring)
• Threaded insert fitting for stripped threads

All repairs are verified by CMM before return to client. We maintain a repair job file with before/after dimensional records.`,
    capabilities: [
      'Shaft regrinding and re-profiling',
      'Tyre mold cavity EDM repair',
      'Flange and coupling face refacing',
      'Housing bore re-machining',
      'Thread and keyway repair',
      'Metallizing/build-up before regrinding',
      'CMM verification post-repair',
      'Before/after dimensional report',
    ],
    products: ['Shaft Repair', 'Mold Cavity Repair', 'Flange Refacing', 'Housing Rebore', 'Thread Repair'],
  },
];

// ─── PORTFOLIO ───────────────────────────────────────────────────────────────
export const portfolio = [
  {
    id: 'tyre-molds-auto',
    title: 'Automobile Tyre Molds',
    category: 'Tyre Molds',
    description:
      'Precision EDM-machined tyre mold segments for passenger car and two-wheeler tyre manufacturers. Complex tread patterns with Ra 0.4µm surface finish and tight parting line tolerances.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345081518/LC/FS/UC/1246724/automobile-tyre-moulds-500x500.jpeg',
    tags: ['EDM', 'Tyre Molds', 'Automobile'],
    specs: ['Material: P20 Tool Steel', 'Surface Finish: Ra 0.4µm', 'Segment type: Radial/Bias', 'Price: ₹5,00,000/piece'],
    videoId: 'aTFafLIuhiQ',
  },
  {
    id: 'tyre-molds-giant',
    title: 'Giant OTR Segment Tyre Molds',
    category: 'Tyre Molds',
    description:
      'Large-scale Off-The-Road (OTR) tyre mold segments for mining and construction equipment. VTL rough turning followed by precision EDM for tread geometry.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345069282/GE/SQ/JR/1246724/segmented-tyre-moulds-500x500.jpeg',
    tags: ['EDM', 'VTL', 'OTR', 'Mining'],
    specs: ['Segment dia: up to 2000mm', 'Material: H13 Tool Steel', 'Process: VTL + EDM', 'Price: ₹8,00,000/piece'],
    videoId: '0whck8iNWwE',
  },
  {
    id: 'ss-shafts',
    title: 'SS Precision Machined Shafts',
    category: 'Precision Shafts',
    description:
      'Ground stainless steel shafts for pump and mechanical seal applications. All shafts ground to h6 tolerance and CMM verified before dispatch.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347611633/ST/YQ/OT/1246724/precision-machined-shaft-500x500.jpg',
    tags: ['CNC Turning', 'Grinding', 'SS304/316/416'],
    specs: ['Dia: 10mm–250mm', 'Material: SS304/316/416', 'Tolerance: h6', 'Finish: Ra 0.4–0.8µm'],
    videoId: null,
  },
  {
    id: 'vmc-components',
    title: 'VMC Machined Components',
    category: 'Machined Components',
    description:
      'Prismatic components, pump housings, valve bodies, and brackets machined on vertical machining centres with full CMM verification.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347649996/FR/DL/KA/1246724/vmc-machined-components-500x500.jpeg',
    tags: ['VMC', 'Milling', 'Boring'],
    specs: ['Table: up to 1000×500mm', 'Tolerance: ±0.01mm', '3-axis & 4-axis', 'Materials: Steel/SS/CI/Al'],
    videoId: null,
  },
  {
    id: 'precision-machined-components',
    title: 'Precision Machined Components',
    category: 'Machined Components',
    description:
      'High-precision general machined components for pumps, compressors, and mechanical seal assemblies. Full inspection documentation.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347650800/KM/LD/UM/1246724/precision-machined-components-500x500.jpeg',
    tags: ['CNC', 'Precision', 'Multi-axis'],
    specs: ['Tolerance: ±0.005mm', 'CMM verified', 'Full DRR included', 'Batch or one-off'],
    videoId: null,
  },
  {
    id: 'aluminum-parts',
    title: 'Aluminium Machined Parts',
    category: 'Machined Components',
    description:
      'Lightweight aluminum components for electro-mechanical equipment, housings, and instrument components. 5-axis and VMC machined.',
    image: 'https://3.imimg.com/data3/JY/IR/MY-1246724/aluminium-machined-parts-500x500.jpg',
    tags: ['Aluminum', '5-Axis', 'VMC'],
    specs: ['Material: AA6061/7075', 'Tolerance: ±0.01mm', 'Anodizing ready', 'Complex profiles OK'],
    videoId: null,
  },
  {
    id: '5-axis-machined',
    title: '5-Axis CNC Machined Parts',
    category: 'CNC Components',
    description:
      'Complex multi-face components machined in single setups using full 5-axis simultaneous motion for aerospace and industrial OEMs.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345065276/OR/PL/AU/1246724/5-axis-machining-services-500x500.jpeg',
    tags: ['5-Axis', 'Complex Profile', 'Single-Setup'],
    specs: ['5-axis simultaneous', 'Tolerance: ±0.01mm', 'Sculptured surfaces', 'Reduced fixturing'],
    videoId: null,
  },
  {
    id: 'precision-machining-services',
    title: 'CNC Precision Machining Services',
    category: 'CNC Components',
    description:
      'General CNC precision machining services — turning, milling, drilling, boring, and grinding for custom component requirements.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347716515/BU/YZ/RN/1246724/precision-machining-services-500x500.jpeg',
    tags: ['CNC', 'Turning', 'Milling', 'Grinding'],
    specs: ['All CNC processes', 'Prototype to production', 'Material flexibility', '24hr quote turnaround'],
    videoId: null,
  },
];

// ─── WHY CHOOSE US ───────────────────────────────────────────────────────────
export const whyChooseUs = [
  {
    title: 'Micron-Level Precision',
    desc: '±0.005mm tolerances maintained consistently across production batches. CMM verification on every order.',
    icon: 'Target',
    stat: '±0.005mm',
  },
  {
    title: 'Export-Grade Quality',
    desc: 'Supplying to UK, France, Canada, and USA since 2008. Our documentation and traceability meets ISO-compliant OEM requirements.',
    icon: 'Globe',
    stat: '4 Countries',
  },
  {
    title: 'Full-Process Under One Roof',
    desc: 'CNC turning, VMC, 5-axis, VTL, EDM, and grinding — all in-house. No outsourcing, better lead time, single accountability.',
    icon: 'Building2',
    stat: '7 Processes',
  },
  {
    title: '20 Years of Excellence',
    desc: 'Founded 2004 by Mr. Sateesh Pol. Two decades of growing technical capability and long-term client relationships.',
    icon: 'Award',
    stat: '20+ Years',
  },
  {
    title: 'Material Traceability',
    desc: 'Every batch ships with Mill Test Reports (MTRs) from SAIL, Viraj, or Venus Pipes. Full material traceability guaranteed.',
    icon: 'FileCheck',
    stat: '100% Traced',
  },
  {
    title: 'Competitive Lead Times',
    desc: 'Quote within 24 hours. Production scheduling optimized for batch sizes from 1 to 10,000+ with reliable delivery.',
    icon: 'Clock',
    stat: '24hr Quote',
  },
];

// ─── MILESTONES ──────────────────────────────────────────────────────────────
export const milestones = [
  { year: 2004, title: 'Founded', desc: 'Allied Industries established by Mr. Sateesh Pol in MIDC Ambad, Nashik with a focus on precision CNC machining for local pump and compressor manufacturers.' },
  { year: 2007, title: 'VMC Investment', desc: 'Added first VMC (Vertical Machining Centre) — enabling prismatic and housing component manufacturing for broader clientele.' },
  { year: 2008, title: 'First Export Order', desc: 'Secured first international supply agreement with a UK-based mechanical seal manufacturer — the beginning of Allied Industries\' global presence.' },
  { year: 2010, title: 'Export to France', desc: 'Added a French industrial client for precision shaft supply — expanding European export portfolio.' },
  { year: 2012, title: '5-Axis Capability', desc: 'Invested in 5-axis CNC machining centre — enabling complex multi-face component production in a single setup for high-value OEM clients.' },
  { year: 2015, title: 'EDM for Tyre Molds', desc: 'Added Electrical Discharge Machining (EDM) capability — opening the automobile tyre mold sector and adding a high-value product line.' },
  { year: 2017, title: 'GST Registration', desc: 'Registered under GST (27AAKFA0383L1Z9) — formal recognition of scale, compliance, and readiness for larger institutional clients.' },
  { year: 2019, title: 'North America Entry', desc: 'Began supplying precision shafts and machined components to Canadian and US industrial clients. IEC code 0304012203 registered for exports.' },
  { year: 2022, title: 'VTL & Giant OTR Molds', desc: 'Expanded VTL capacity to accommodate giant OTR segment tyre molds for mining and construction equipment — handling components up to 2 tonnes.' },
  { year: 2024, title: '20 Years of Excellence', desc: 'Celebrating two decades of precision engineering. 50 skilled team members, 4 export markets, and a growing pipeline of global OEM partnerships.' },
];

// ─── INFRASTRUCTURE ──────────────────────────────────────────────────────────
export const infrastructure = [
  { label: 'Factory Area', value: '5,000+ sq.ft', icon: 'Building2' },
  { label: 'Precision Accuracy', value: '0.5 Micron', icon: 'Target' },
  { label: 'CNC Machines', value: '12+ Axes', icon: 'Settings' },
  { label: 'Quality System', value: 'CMM Verified', icon: 'CheckCircle' },
];

export const machineList = [
  { name: 'CNC Turning Centres', detail: 'Multi-axis, dia. 5–500mm, length 2000mm', count: 'Multiple' },
  { name: 'VMC (Vertical Machining Centres)', detail: 'Table 1000×500mm, 12,000 RPM spindle', count: 'Multiple' },
  { name: '5-Axis CNC Centre', detail: 'Simultaneous A/B/C axes, sculptured surfaces', count: '1' },
  { name: 'VTL (Vertical Turret Lathe)', detail: 'Chuck dia. 1000mm, 2-tonne capacity', count: '1' },
  { name: 'Sinker EDM', detail: 'Tyre mold cavities, Ra 0.4µm', count: 'Multiple' },
  { name: 'Wire EDM', detail: '0.25mm wire, ±0.01mm profiles', count: '1' },
  { name: 'Cylindrical Grinding', detail: 'Shaft grinding, h6/g6 tolerance', count: '1' },
  { name: 'CMM (Coordinate Measuring Machine)', detail: 'Full dimensional reporting, every batch', count: '1' },
];

// ─── VISION ──────────────────────────────────────────────────────────────────
export const vision = {
  mission: 'To deliver world-class precision engineering solutions that power critical industrial systems globally — with zero compromise on quality, lead time, or repeatability.',
  visionStatement: 'To be the most trusted precision machining partner for global OEMs in the pump, compressor, and sealing industries — known for innovation, accuracy, and reliability.',
  values: [
    { title: 'Precision First', desc: 'Every micron matters. We engineer to specification, not approximation. No shortcuts in setup, tooling, or inspection.', icon: 'Target' },
    { title: 'Export Mindset', desc: 'Global quality standards applied to every job, regardless of destination. ISO-compliant documentation on every shipment.', icon: 'Globe' },
    { title: 'Client Partnership', desc: 'We work as an extension of your engineering team. Drawing queries answered within 4 hours, not 4 days.', icon: 'Handshake' },
    { title: 'Continuous Investment', desc: 'Investment in machinery, skills, and processes is never optional. Every year sees new capability added to our facility.', icon: 'TrendingUp' },
  ],
};

// ─── BLOG POSTS ──────────────────────────────────────────────────────────────
export const blogPosts = [
  {
    slug: 'precision-cnc-machining-tolerances',
    title: 'Understanding Micron-Level Tolerances in CNC Machining',
    excerpt: 'How do precision manufacturers achieve ±0.005mm tolerances consistently across production runs? We break down the machines, processes, and verification steps that make sub-micron accuracy possible.',
    content: `## What Is Micron-Level Precision?

In CNC machining, precision is measured in microns (µm) — one millimetre divided by 1,000. A human hair is approximately 70µm thick. Achieving tolerances of ±5µm (0.005mm) means holding variation tighter than one-fourteenth of a hair's width, across hundreds of identical parts.

At Allied Industries, our standard tolerance for precision shafts and turned components is ±0.005mm on critical dimensions. For tyre mold cavities produced by EDM, we achieve ±0.002mm on tread pattern depths. These numbers represent real manufacturing achievement — not marketing claims.

## The Four Pillars of Consistent Precision

**Machine Rigidity** — A machine tool that flexes under cutting forces cannot hold tight tolerances. Our CNC lathes and VMC machines use Meehanite cast-iron bases with hand-scraped guideways and dampened spindle systems to eliminate vibration at the cutting zone. Thermal stability of the machine structure itself is equally important.

**Thermal Management** — Metal expands as it heats. A 1°C temperature change in a 500mm steel workpiece causes approximately 6µm of linear expansion — enough to push a ±5µm job outside tolerance. Our shop floor maintains 20°C ± 1°C, and all critical final measuring is done in a temperature-controlled quality room. Tools are allowed to reach thermal equilibrium before critical cuts.

**Tooling Discipline** — Premium carbide inserts with precise edge geometry are non-negotiable. We use tooling from Sandvik Coromant and Kennametal for all critical operations. Inserts are replaced at fixed interval (number of components or machine runtime) — never run to failure. Tool runout is measured on a presetter before every setup.

**CMM Verification** — Every precision component batch is verified on our Coordinate Measuring Machine before release. CMM probing touches physical surfaces to measure actual dimensions, with software comparing results to the CAD nominal and flagging any deviation beyond tolerance. The CMM report becomes part of the permanent batch record and accompanies the shipment.

## Why This Matters for Your Application

In mechanical seals, a shaft diameter 10µm oversize means the seal face cannot seat correctly — leading to leakage at operating pressure. In tyre molds, a 20µm variation in tread groove depth causes non-uniform tread wear on the finished tyre, which causes vibration and shortens tyre life.

Precision is not a premium feature you pay extra for. It is the baseline requirement for components that must work reliably in demanding applications.

## Our Commitment

Every part that leaves Allied Industries carries a dimensional report. If it does not meet the drawing specification, it does not ship. We back this with full material traceability — Mill Test Reports from SAIL, Viraj, or Venus Pipes are archived per batch. When our UK or French customers ask for documentation, it is ready.`,
    author: 'Allied Industries Technical Team',
    date: '2024-10-15',
    readTime: '6 min read',
    category: 'CNC Technology',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/347716515/BU/YZ/RN/1246724/precision-machining-services-250x250.jpeg',
  },
  {
    slug: 'tyre-mold-edm-manufacturing',
    title: 'How EDM Transforms Tyre Mold Manufacturing',
    excerpt: "Electrical Discharge Machining (EDM) is the secret behind the intricate tread patterns in modern tyre molds. Here's the complete process — from raw steel blank to finished mold segment.",
    content: `## The Challenge of Tyre Mold Geometry

A modern radial car tyre tread has dozens of grooves, lateral channels, sipes, and noise-reduction slots — all at precise depths and angles, with sharp internal corners that conventional milling cannot produce. The mold cavity must reproduce this geometry in reverse, in hardened steel, with surface finish fine enough that it won't print defects onto the rubber compound during vulcanization.

The process that makes this possible is Electrical Discharge Machining.

## What Is EDM?

EDM removes material through controlled electrical discharges (sparks) between a shaped electrode and the workpiece, submerged in dielectric fluid. The sparks erode material micron by micron, creating a surface that mirrors the electrode geometry exactly — regardless of how complex or sharp-cornered. There is no cutting force, so the workpiece is not stressed, and extremely fine features can be reproduced.

At Allied Industries, we use two EDM processes in tyre mold production:

**Sinker (Die Sinking) EDM** — A graphite electrode machined to the negative of the tread cavity is sunk into the hardened steel mold blank. Multiple electrode passes (roughing and finishing) progressively achieve the final surface finish. Roughing passes remove bulk material quickly; finishing passes achieve Ra 0.4µm surface quality.

**Wire EDM** — A thin brass wire (0.25mm diameter) is used to cut external profiles, parting surfaces, and precision vents. Wire EDM achieves ±0.01mm on cut profiles with zero cutting force, making it ideal for the tight-tolerance external geometry of mold segments.

## Our Complete Tyre Mold Process

1. Raw tool steel blank procurement (P20 for automotive, H13 for OTR) with Mill Test Report
2. Rough machining on VMC — to within 0.3mm of final profile
3. Heat treatment — stress relief and hardening (where specified)
4. Graphite electrode manufacture on 5-axis CNC centre
5. Sinker EDM — tread cavity roughing (Ra 0.8µm intermediate)
6. Wire EDM — segment profile, vent holes, parting surfaces
7. Finish EDM — final surface quality (Ra 0.4µm)
8. CMM inspection — all critical dimensions versus customer drawing
9. Assembly trial on mold fixture — segment fit verification
10. Packing and dispatch with full inspection documentation

## Giant OTR Molds — The Scale Challenge

For Off-The-Road tyres used in mining and construction, everything scales dramatically. Segment diameters reach 1,800–2,000mm. Blanks weigh 500–800kg. Our VTL handles rough and semi-finish turning of these massive blanks before they move to EDM for tread geometry.

The EDM parameters must be adjusted for the larger electrode mass and different thermal characteristics of H13 tool steel versus the P20 used for automotive molds. Our EDM operators have developed specific programs through years of OTR mold production.

## Why Allied Industries?

We are one of the few precision engineering shops in the Nashik region combining VTL, VMC, 5-axis CNC, sinker EDM, and wire EDM under one roof. This means the entire mold manufacturing process happens in one facility — eliminating inter-vendor transport damage, improving communication between process stages, and giving our clients a single point of accountability.`,
    author: 'Allied Industries Technical Team',
    date: '2024-09-08',
    readTime: '7 min read',
    category: 'Tyre Molds',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345081518/LC/FS/UC/1246724/automobile-tyre-moulds-500x500.jpeg',
  },
  {
    slug: 'exporting-precision-components-from-nashik',
    title: 'Exporting Precision Engineering from Nashik to Global Markets',
    excerpt: 'How Allied Industries built export relationships with UK, France, Canada, and USA — and what it actually takes to meet global OEM quality requirements from an MIDC Ambad facility.',
    content: `## Nashik's Quiet Manufacturing Strength

MIDC Ambad in Nashik does not appear on global manufacturing maps. Yet within its industrial estates, a cluster of precision engineering firms quietly supplies components to OEMs across Europe and North America. Allied Industries has been part of that cluster since 2004 — and has been exporting since 2008.

In 16 years of export supply, we have learned that competing globally is not primarily about cost. It is about consistency, documentation, communication, and credibility. The Indian cost advantage is real — but it evaporates instantly the moment a shipment is rejected for dimensional non-conformance or missing paperwork.

## What Global Industrial Buyers Actually Require

When a UK or French mechanical seal OEM places an order with an Indian supplier, they are not just buying parts — they are accepting a quality risk into their supply chain. Their purchasing manager needs to be able to defend that decision to their engineering team. What makes that defense possible:

**Dimensional Reports** — Not just "passed inspection" stamps, but actual CMM-measured values against the drawing nominal, for every critical dimension, every batch. Our reports show the nominal, the tolerance band, the actual measured value, and whether it passes. No ambiguity.

**Material Certifications** — Every shipment carries Mill Test Reports (MTRs) from the steel supplier, with heat number traceability to the batch used. SS316 is SS316 only when it comes with a traceable cert. Our customers in France and UK require this without exception.

**On-Time Delivery** — A 4-week lead time quoted must be a 4-week lead time delivered. No excuses about raw material delays or machine breakdown. Our customers build this into their production schedules. Late delivery means their production line stops.

**Technical Responsiveness** — Engineering queries answered within 4 hours. Drawing clarifications resolved the same day. Deviations (when they occur) communicated immediately with corrective action. We don't make our customers chase us.

## How We Built This Capability

Allied Industries' export quality capability was built incrementally:

**2015 — CMM Investment**: CMM-based inspection replaced manual gauging for all export components. Eliminated ambiguity in dimensional reporting.

**2016 — Material Traceability System**: Every incoming steel heat is logged with MTR, allocated to specific job numbers, and archived. Enables full lot traceability.

**2019 — IEC Registration (0304012203)**: Formal export licensing enables direct export documentation and reduces third-party broker dependency.

**2022 — Export Coordination Role**: Dedicated team member handles all overseas client communication, drawing reviews, and shipping documentation. Response time dropped from 24 hours to 4 hours.

## The India Export Opportunity

Post-2020 global supply chain diversification has dramatically increased the RFQ pipeline for Indian precision engineering firms. European and North American OEMs that previously single-sourced from Chinese suppliers are actively qualifying Indian alternates.

The opportunity is real. But qualifying is the beginning, not the end. Maintaining the shipment quality and documentation standard that lets a global OEM stay comfortable with an Indian supplier over years — that is the harder job.

At Allied Industries, that consistency has been our operating principle since our first export order in 2008.`,
    author: 'Allied Industries Management',
    date: '2024-08-20',
    readTime: '6 min read',
    category: 'Export',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/345065276/OR/PL/AU/1246724/5-axis-machining-services-500x500.jpeg',
  },
];

// ─── NAV LINKS ───────────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// ─── YOUTUBE VIDEOS ──────────────────────────────────────────────────────────
export const videos = [
  {
    id: 'aTFafLIuhiQ',
    title: 'Automobile Tyre Mold Manufacturing',
    desc: 'Watch our EDM process for automobile tyre mold segment production — from blank to finished cavity.',
    thumb: 'https://img.youtube.com/vi/aTFafLIuhiQ/maxresdefault.jpg',
  },
  {
    id: '0whck8iNWwE',
    title: 'Giant OTR Segment Tyre Mold',
    desc: 'Giant Off-The-Road tyre mold segment production using VTL and EDM at Allied Industries, Nashik.',
    thumb: 'https://img.youtube.com/vi/0whck8iNWwE/maxresdefault.jpg',
  },
];
