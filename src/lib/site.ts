export const site = {
  name: "Hub Plumbing & Mechanical",
  shortName: "Hub Plumbing",
  phone: "212-929-3781",
  phoneHref: "tel:+12129293781",
  altPhone: "917-634-8888",
  address: "103 Charles Street, Basement Front Entrance",
  city: "New York, NY 10014",
  area: "West Village, Manhattan",
  masterPlumber: "John L. Wood",
  license: "NYC Licensed Master Plumber #2391",
  backflow: "NYC Backflow Prevention Specialist Cert. #1003B",
  tagline: "Setting the standard in the service industry",
  slogan: "Red Carpet Service",
  hours: "24/7 — Same-Day & Emergency Service",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Red Carpet Service", href: "#redcarpet" },
  { label: "About", href: "#about" },
  { label: "Service Areas", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: "Emergency Plumbing",
    desc: "Burst pipes, major leaks and overflows handled fast — same-day and 24/7 emergency response across NYC.",
    icon: "Siren",
  },
  {
    title: "Water Heaters",
    desc: "Repair, replacement and new tank or tankless water heater installation for reliable hot water.",
    icon: "Flame",
  },
  {
    title: "Residential Heating",
    desc: "Boiler and heating service, repair and maintenance to keep your home warm all winter long.",
    icon: "ThermometerSun",
  },
  {
    title: "Leak Detection",
    desc: "Advanced, non-invasive leak detection that finds hidden leaks before they cause costly damage.",
    icon: "Droplets",
  },
  {
    title: "Faucets, Sinks & Disposals",
    desc: "Repair and installation of faucets, sinks and garbage disposals with a flawless finish.",
    icon: "ShowerHead",
  },
  {
    title: "New Fixtures & Remodeling",
    desc: "Kitchen and bath plumbing remodels and new fixture installation, done clean and to code.",
    icon: "Bath",
  },
  {
    title: "Water Quality",
    desc: "Filtration and water quality solutions for cleaner, healthier water throughout your home.",
    icon: "Filter",
  },
  {
    title: "Code Violations",
    desc: "We diagnose and correct NYC plumbing code violations and get your property back to compliant.",
    icon: "ClipboardCheck",
  },
  {
    title: "Preventative Maintenance",
    desc: "Routine care and inspections that keep your plumbing and heating running trouble-free.",
    icon: "Wrench",
  },
];

export const redCarpet = [
  {
    title: "The Red Carpet, Literally",
    desc: "Our plumbers roll out a red carpet, slip booties over their boots and protect every surface they touch. Your home is left cleaner than we found it.",
    icon: "Sparkles",
  },
  {
    title: "Uniformed & Badged",
    desc: "Crisp, clean uniforms and visible ID badges. You always know exactly who is in your home — professional from the first knock.",
    icon: "BadgeCheck",
  },
  {
    title: "On Your Schedule",
    desc: "Service at your convenience across the NYC metro area, with in-house operators who actually understand your needs.",
    icon: "Clock",
  },
  {
    title: "Master-Plumber Quality",
    desc: "Every job is backed by a licensed NYC Master Plumber. No job is too big or too small — and it's done right the first time.",
    icon: "ShieldCheck",
  },
];

export const stats = [
  { value: "20+", label: "Years Serving NYC" },
  { value: "#2391", label: "Master Plumber License" },
  { value: "24/7", label: "Emergency Service" },
  { value: "5★", label: "Red Carpet Rated" },
];

export const steps = [
  {
    step: "01",
    title: "Call or Book Online",
    desc: "Reach a real, in-house operator who listens and schedules service at your convenience — same-day available.",
  },
  {
    step: "02",
    title: "Meet Your Technician",
    desc: "A uniformed, badged Hub pro arrives on time, rolls out the red carpet and protects your home.",
  },
  {
    step: "03",
    title: "Clear, Upfront Pricing",
    desc: "We explain the problem and the price before any work begins. No surprises, no pressure.",
  },
  {
    step: "04",
    title: "Done Right, Left Spotless",
    desc: "Expert repair backed by a Master Plumber — and we clean up so well you'd never know we were there.",
  },
];

export const testimonials = [
  {
    name: "Bob",
    area: "Greenwich Village",
    text: "Excellent service at an affordable price. The technician was professional, covered his boots, and left everything spotless. Would definitely use again!",
  },
  {
    name: "Danielle M.",
    area: "Chelsea",
    text: "Called Hub for a burst pipe and they came the same day. Honest, tidy and genuinely kind. It really did feel like the red-carpet treatment they promise.",
  },
  {
    name: "Marcus T.",
    area: "TriBeCa",
    text: "Our boiler died in January. Hub diagnosed it fast, gave a clear price up front, and had us warm again by evening. True master-plumber work.",
  },
];

export const areas = {
  Manhattan: [
    "West Village",
    "Greenwich Village",
    "Chelsea",
    "SoHo",
    "TriBeCa",
    "Upper East Side",
    "Upper West Side",
    "Harlem",
    "Midtown",
    "Financial District",
  ],
  Brooklyn: [
    "Brooklyn Heights",
    "Park Slope",
    "Williamsburg",
    "Bay Ridge",
    "Flatbush",
    "DUMBO",
  ],
  Queens: [
    "Astoria",
    "Long Island City",
    "Flushing",
    "Jamaica",
    "Forest Hills",
    "Sunnyside",
  ],
};

export const faqs = [
  {
    q: "What is “Red Carpet Service”?",
    a: "It's our promise to treat you like a celebrity. Our plumbers roll out a red carpet, wear booties over their boots, arrive in clean uniforms with ID badges, and leave your home spotless. Hub was even featured in the book “The Celebrity Experience” for our customer-service standards.",
  },
  {
    q: "Are you a licensed Master Plumber?",
    a: "Yes. Hub Plumbing & Mechanical is led by John L. Wood, a NYC Licensed Master Plumber (#2391) and NYC Backflow Prevention Specialist (Cert. #1003B). Every job is backed by master-plumber expertise.",
  },
  {
    q: "Do you offer same-day and emergency service?",
    a: "Absolutely. We provide same-day and 24/7 emergency plumbing and heating repairs throughout the Greater NYC metro area. No job is too big or too small.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve Manhattan, Brooklyn, Queens, the Bronx and Staten Island — from our home base at 103 Charles Street in the West Village.",
  },
  {
    q: "Do you handle both homes and businesses?",
    a: "Yes. Hub provides expert residential and commercial plumbing and heating services, from a single fixture to full remodels and preventative maintenance programs.",
  },
];
