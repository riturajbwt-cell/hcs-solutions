export const contact = {
  phone: "+91 94921 97406",
  phoneHref: "tel:+919492197406",
  alternatePhone: "+91 92906 82794",
  alternatePhoneHref: "tel:+919290682794",
  email: "info@hcssolutions.in",
  emailHref: "mailto:info@hcssolutions.in",
  quoteHref: "mailto:info@hcssolutions.in?subject=Project%20enquiry%20%7C%20HCS%20Solutions",
};

export const officeLocations = [
  {
    area: "Kukatpally",
    address: "Flat 102, Amar Apartments, Bhagya Nagar Colony Rd, Kukatpally, Hyderabad 500072",
    mapHref: "https://www.google.com/maps/search/?api=1&query=Amar+Apartments+Bhagya+Nagar+Colony+Road+Kukatpally+Hyderabad",
  },
  {
    area: "Ameerpet",
    address: "Flat 101, KVR Enclave, 7-1-201, Ameerpet, Hyderabad 500016",
    mapHref: "https://www.google.com/maps/search/?api=1&query=KVR+Enclave+Ameerpet+Hyderabad",
  },
];

export const aboutLinks = [
  { id: "company-profile", name: "Company Profile" },
  { id: "our-expertise", name: "Our Expertise" },
  { id: "why-choose-us", name: "Why Choose Us?" },
];

export const productGroups = [
  {
    id: "biometric-attendance",
    name: "Biometric Attendance",
    description: "Face, fingerprint and card readers for straightforward time and attendance.",
    items: [
      { id: "essl-biometric-systems", name: "eSSL Biometric Systems" },
      { id: "zkteco-biometric-systems", name: "ZKTeco Biometric Systems" },
      { id: "biomax-attendance-devices", name: "Biomax Attendance Devices" },
    ],
  },
  {
    id: "entrance-access-control",
    name: "Entrance & Access Control",
    description: "Manage pedestrian and vehicle entry, from a single door to a busy campus.",
    items: [
      { id: "tripod-turnstiles", name: "Tripod Turnstiles" },
      { id: "flap-barriers", name: "Flap Barriers" },
      { id: "swing-barriers", name: "Swing Barriers" },
      { id: "boom-barriers", name: "Boom Barriers" },
      { id: "bollard-systems", name: "Bollard Systems" },
      { id: "door-access-control", name: "Door Access Control" },
      { id: "dfmd", name: "DFMD (Door Frame Metal Detector)" },
      { id: "baggage-scanners", name: "Baggage Scanners" },
      { id: "automatic-glass-doors", name: "Automatic Glass Doors" },
    ],
  },
  {
    id: "gate-automation-systems",
    name: "Gate Automation Systems",
    description: "Motorised gates suited to your opening, driveway and daily traffic.",
    items: [
      { id: "sliding-gate-systems", name: "Sliding Gate Systems" },
      { id: "swing-gate-systems", name: "Swing Gate Systems" },
      { id: "roller-gate-systems", name: "Roller Gate Systems" },
    ],
  },
  {
    id: "shutter-garage-systems",
    name: "Shutter & Garage Systems",
    description: "Powered openings for shops, private garages and industrial premises.",
    items: [
      { id: "automatic-rolling-shutters", name: "Automatic Rolling Shutters" },
      { id: "automatic-garage-door-systems", name: "Automatic Garage Door Systems" },
    ],
  },
];

export const solutions = [
  {
    id: "workforce-management",
    name: "Workforce Management",
    headline: "A better way to clock in.",
    description: "Give teams a quick way to mark attendance and give managers a reliable record of shifts, arrivals and departures.",
    image: "/images/solution-workforce.webp",
    alt: "An employee clocking in at a biometric terminal before starting a manufacturing shift",
    productId: "biometric-attendance",
    productLabel: "Browse biometric devices",
  },
  {
    id: "building-access-management",
    name: "Building Access Management",
    headline: "The right people, through the right doors.",
    description: "Manage who can enter staff areas, shared facilities and restricted rooms with door access controls that fit the way your building runs.",
    image: "/images/solution-building-access.webp",
    alt: "A card presented to a compact access reader at a glass and timber office entrance",
    productId: "door-access-control",
    productLabel: "Explore door access control",
  },
  {
    id: "pedestrian-access-management",
    name: "Pedestrian Access Management",
    headline: "Keep people moving through busy entrances.",
    description: "Choose turnstiles, flap barriers or swing gates based on your peak footfall, available space and accessibility needs.",
    image: "/images/entrance-daylight.webp",
    alt: "Glass-wing pedestrian speed gates in a light-filled commercial lobby",
    productId: "entrance-access-control",
    productLabel: "Compare entrance systems",
  },
  {
    id: "vehicle-access-parking",
    name: "Vehicle Access & Parking Management",
    headline: "Smoother arrivals. Controlled entry.",
    description: "Manage vehicle flow at offices, housing societies and industrial sites with boom barriers, bollards and automated gates.",
    image: "/images/vehicle-barrier.webp",
    alt: "A vehicle waiting at an automatic boom barrier outside an office park",
    productId: "boom-barriers",
    productLabel: "Explore boom barriers",
  },
  {
    id: "residential-automation",
    name: "Residential Automation",
    headline: "A smoother arrival home.",
    description: "Make everyday arrivals easier with motorised driveway gates and garage doors designed around your property.",
    image: "/images/residential-gate.webp",
    alt: "A motorised slatted sliding gate at a contemporary home",
    productId: "gate-automation-systems",
    productLabel: "Explore gate automation",
  },
  {
    id: "commercial-industrial-automation",
    name: "Commercial & Industrial Automation",
    headline: "Automation built for the working day.",
    description: "Equip loading areas, storefronts and industrial entrances with motorised shutters and gates specified for the opening and frequency of use.",
    image: "/images/industrial-shutter.webp",
    alt: "A motorised rolling shutter at a commercial loading entrance",
    productId: "shutter-garage-systems",
    productLabel: "Explore shutter systems",
  },
  {
    id: "security-screening-solutions",
    name: "Security Screening Solutions",
    headline: "Screen people and bags at the point of entry.",
    description: "Plan a screening lane around your entrance layout and visitor volumes using walk-through metal detectors and baggage scanners.",
    image: "/images/security-screening.webp",
    alt: "A walk-through metal detector and baggage scanner at a screening checkpoint",
    productId: "dfmd",
    productLabel: "Explore screening equipment",
  },
];

export const articles = [
  {
    category: "Biometric attendance",
    title: "Choosing a biometric attendance system in Hyderabad",
    summary: "What to look for in a reader, how it connects and who will support it after installation.",
    href: "https://hcssolutions.in/biometric-attendance-system-dealers/",
  },
  {
    category: "Gate automation",
    title: "When does it make sense to automate your gate?",
    summary: "What to consider before upgrading to an automatic gate.",
    href: "https://hcssolutions.in/smart-gates-vs-traditional-gates-why-its-time-to-upgrade/",
  },
  {
    category: "Access control",
    title: "Five ways access control helps your business",
    summary: "How entry permissions and access logs simplify site management.",
    href: "https://hcssolutions.in/top-5-reasons-to-invest-in-an-access-control-system-for-your-business/",
  },
];
