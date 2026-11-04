import { IMG } from "./images";
import type { Lead, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  company: "SAK Exporters",
  tagline: "Construction machinery from China, delivered to your port.",
  phone: "+86 21 0000 0000",
  whatsapp: "8613800000000",
  email: "sales@sakexporters.com",
  address: "Shanghai, China — full office address to be added",
  hours: "Mon–Sat, 9:00–18:00 (China Standard Time)",
  hero_title: "Excavators, loaders and trucks — straight from China to your site.",
  hero_sub:
    "Browse real machines with real prices. Tell us where you are, we handle inspection, paperwork and shipping.",
  announcement:
    "Every machine comes with a video walk-around and inspection report before you pay the balance.",
  deposit_percent: 50,
  payment_terms:
    "50% deposit confirms your order and reserves the machine. The remaining 50% is paid before the machine is released for shipping. Prices are FOB China port unless a CIF quote is requested.",
};

const t = (d: number) => new Date(Date.now() - d * 86400000).toISOString();

type Seed = Omit<Product, "id" | "created_at">;

const TERMS_STD =
  "FOB China port. 50% deposit to reserve, 50% balance before release for shipping. Inspection report and video walk-around supplied before balance payment.";

export const SEED_PRODUCTS: Seed[] = [
  {
    slug: "komatsu-pc200-8-2016", title: "Komatsu PC200-8 Crawler Excavator", category: "Excavators", brand: "Komatsu", model: "PC200-8",
    year: 2016, condition: "Used", hours: 6800, location: "Shanghai", price_usd: 31500, price_note: "FOB Shanghai",
    description: "Well-kept 20-tonne class excavator, the workhorse of road and site work. Original paint on the boom, new track shoes fitted this year, hydraulics tested under load. Ready to ship in one 40ft flat rack or RoRo.",
    terms: TERMS_STD, specs: { "Operating weight": "19,800 kg", Engine: "Komatsu SAA6D107E-1, 110 kW", "Bucket capacity": "0.8–1.0 m³", "Max dig depth": "6.62 m", "Undercarriage": "Approx. 70% remaining" },
    images: [IMG["komatsu-pc200"]], status: "available", featured: true,
  },
  {
    slug: "komatsu-pc60-7-2014", title: "Komatsu PC60-7 Mini Excavator", category: "Excavators", brand: "Komatsu", model: "PC60-7",
    year: 2014, condition: "Used", hours: 4200, location: "Qingdao", price_usd: 14800, price_note: "FOB Qingdao",
    description: "Compact 6-tonne digger for trenching, utilities and tight yards. Fits inside a 40ft HC container with the boom folded, so shipping is cheap.",
    terms: TERMS_STD, specs: { "Operating weight": "5,900 kg", Engine: "Komatsu 4D95, 36 kW", "Bucket capacity": "0.22 m³", "Max dig depth": "4.0 m" },
    images: [IMG["komatsu-pc60"]], status: "available", featured: true,
  },
  {
    slug: "komatsu-pc138us-8-2015", title: "Komatsu PC138US-8 Short-Tail Excavator", category: "Excavators", brand: "Komatsu", model: "PC138US-8",
    year: 2015, condition: "Used", hours: 5100, location: "Tianjin", price_usd: 26900, price_note: "FOB Tianjin",
    description: "Short tail-swing 13-tonne excavator — the one to buy for city roads and working next to walls. Clean cab, A/C working.",
    terms: TERMS_STD, specs: { "Operating weight": "13,500 kg", Engine: "Komatsu SAA4D107E-1, 74 kW", "Bucket capacity": "0.5 m³", "Max dig depth": "6.0 m" },
    images: [IMG["komatsu-pc138"]], status: "available", featured: false,
  },
  {
    slug: "caterpillar-330d-2013", title: "Caterpillar 330D Excavator", category: "Excavators", brand: "Caterpillar", model: "330D",
    year: 2013, condition: "Used", hours: 9400, location: "Shanghai", price_usd: 38500, price_note: "FOB Shanghai",
    description: "30-tonne class machine for quarry and heavy earthmoving. Engine and pump rebuilt at 8,000 hours with receipts available.",
    terms: TERMS_STD, specs: { "Operating weight": "30,500 kg", Engine: "Cat C9 ACERT, 180 kW", "Bucket capacity": "1.6 m³", "Max dig depth": "7.3 m" },
    images: [IMG.cat330], status: "available", featured: true,
  },
  {
    slug: "jcb-js220lc-2018", title: "JCB JS220LC Tracked Excavator", category: "Excavators", brand: "JCB", model: "JS220LC",
    year: 2018, condition: "Used", hours: 3600, location: "Guangzhou", price_usd: 36000, price_note: "FOB Guangzhou",
    description: "Low-hour 22-tonne long-carriage excavator, still on its first set of tracks. One owner, full service history.",
    terms: TERMS_STD, specs: { "Operating weight": "22,300 kg", Engine: "Isuzu AQ-4HK1X, 129 kW", "Max dig depth": "6.7 m" },
    images: [IMG.jcb], status: "reserved", featured: false,
  },
  {
    slug: "komatsu-d65-bulldozer-2012", title: "Komatsu D65 Bulldozer", category: "Bulldozers", brand: "Komatsu", model: "D65EX-16",
    year: 2012, condition: "Used", hours: 8200, location: "Tianjin", price_usd: 42000, price_note: "FOB Tianjin",
    description: "20-tonne dozer with straight-tilt blade and ripper. Good for road building, land clearing and mine support. Undercarriage rebuilt in 2022.",
    terms: TERMS_STD, specs: { "Operating weight": "20,500 kg", Engine: "Komatsu SAA6D125E-5, 138 kW", Blade: "Semi-U tilt", Ripper: "Included" },
    images: [IMG["dozer-komatsu"]], status: "available", featured: false,
  },
  {
    slug: "liebherr-pr736-2016", title: "Liebherr PR 736 Crawler Dozer", category: "Bulldozers", brand: "Liebherr", model: "PR 736",
    year: 2016, condition: "Used", hours: 5600, location: "Shanghai", price_usd: 118000, price_note: "FOB Shanghai",
    description: "Hydrostatic dozer, very smooth to operate and cheap to run. Ideal for fine grading and heavy push work.",
    terms: TERMS_STD, specs: { "Operating weight": "32,000 kg", Drive: "Hydrostatic", Engine: "Liebherr D936 L A6, 220 kW" },
    images: [IMG["dozer-liebherr"]], status: "available", featured: false,
  },
  {
    slug: "caterpillar-950k-wheel-loader-2017", title: "Caterpillar 950K Wheel Loader", category: "Wheel Loaders", brand: "Caterpillar", model: "950K",
    year: 2017, condition: "Used", hours: 7300, location: "Shanghai", price_usd: 62000, price_note: "FOB Shanghai",
    description: "Strong 3.5 m³ loader for aggregates, ports and yards. New tyres fitted, quick-coupler included.",
    terms: TERMS_STD, specs: { "Operating weight": "18,500 kg", Engine: "Cat C7.1, 168 kW", "Bucket capacity": "3.5 m³", Tyres: "23.5R25, new" },
    images: [IMG["loader-cat"]], status: "available", featured: true,
  },
  {
    slug: "sinotruk-howo-mining-dump-2019", title: "Sinotruk HOWO Heavy Dump Truck", category: "Dump Trucks", brand: "Sinotruk", model: "HOWO",
    year: 2019, condition: "Used", hours: null, location: "Qingdao", price_usd: 54000, price_note: "FOB Qingdao",
    description: "Heavy-duty dump truck built for quarry and mine haulage. Reinforced body, spare parts for Sinotruk are easy to find across Africa and Asia.",
    terms: TERMS_STD, specs: { Mileage: "62,000 km", Configuration: "6x4", Engine: "Sinotruk, 400 hp", Body: "Reinforced, 25 m³" },
    images: [IMG.howo], status: "available", featured: true,
  },
  {
    slug: "lovol-lt90-rigid-dump-2021", title: "Lovol LT90 Rigid Dump Truck", category: "Dump Trucks", brand: "Lovol", model: "LT90",
    year: 2021, condition: "Used", hours: 3100, location: "Tianjin", price_usd: 79000, price_note: "FOB Tianjin",
    description: "Off-highway rigid dump truck, low hours, still under original paint. Shipped by break-bulk.",
    terms: TERMS_STD, specs: { Payload: "~90 t class", Hours: "3,100" },
    images: [IMG.lovol], status: "available", featured: false,
  },
  {
    slug: "mercedes-arocs-tipper-2018", title: "Mercedes-Benz Arocs Tipper", category: "Dump Trucks", brand: "Mercedes-Benz", model: "Arocs 4145",
    year: 2018, condition: "Used", hours: null, location: "Shanghai", price_usd: 48500, price_note: "FOB Shanghai",
    description: "8x4 tipper with steel body, popular for construction hauling. Left-hand drive.",
    terms: TERMS_STD, specs: { Mileage: "118,000 km", Configuration: "8x4", Gearbox: "Automatic" },
    images: [IMG.arocs], status: "available", featured: false,
  },
  {
    slug: "liebherr-ltm-1500-mobile-crane", title: "Liebherr LTM 1500-8.1 Mobile Crane", category: "Cranes", brand: "Liebherr", model: "LTM 1500-8.1",
    year: 2014, condition: "Used", hours: 6100, location: "Shanghai", price_usd: 640000, price_note: "FOB Shanghai · price negotiable",
    description: "500-tonne all-terrain crane for major lifting projects. Full inspection certificates and load test records available.",
    terms: TERMS_STD + " Heavy-lift: shipping quoted separately.", specs: { "Max capacity": "500 t", Axles: "8", "Main boom": "84 m" },
    images: [IMG["crane-ltm"]], status: "available", featured: false,
  },
  {
    slug: "case-580-super-l-backhoe-2014", title: "Case 580 Super L Backhoe Loader", category: "Backhoe Loaders", brand: "Case", model: "580 Super L",
    year: 2014, condition: "Used", hours: 5400, location: "Guangzhou", price_usd: 21500, price_note: "FOB Guangzhou",
    description: "Classic backhoe for small contractors — digs, loads, carries. Simple to repair anywhere in the world.",
    terms: TERMS_STD, specs: { "Operating weight": "7,300 kg", Drive: "4WD", "Max dig depth": "4.4 m" },
    images: [IMG.backhoe], status: "available", featured: false,
  },
  {
    slug: "bobcat-t650-2019", title: "Bobcat T650 Compact Track Loader", category: "Skid Steer Loaders", brand: "Bobcat", model: "T650",
    year: 2019, condition: "Used", hours: 2400, location: "Qingdao", price_usd: 27800, price_note: "FOB Qingdao",
    description: "Compact track loader with bucket. Low hours, tracks about 80% left. Two fit in one 40ft container.",
    terms: TERMS_STD, specs: { "Operating weight": "3,900 kg", "Rated load": "1,090 kg", Tracks: "~80% remaining" },
    images: [IMG.bobcat], status: "available", featured: false,
  },
];

export const SEED_LEADS: Omit<Lead, "id">[] = [
  { ref: "SAK-2611-4821", type: "order", product_id: null, product_title: "Komatsu PC200-8 Crawler Excavator", name: "Samuel Okoye", email: "samuel@okoyebuild.example", phone: "+234 802 000 0000", company: "Okoye Building Ltd", country: "Nigeria", port: "Apapa, Lagos", quantity: 1, message: "Need it shipped before January. Please send CIF quote.", status: "new", notes: [], created_at: t(0.2) },
  { ref: "SAK-2611-3307", type: "order", product_id: null, product_title: "Caterpillar 950K Wheel Loader", name: "Hassan Al-Mansoori", email: "hassan@almansoori.example", phone: "+971 50 000 0000", company: "Al Mansoori Contracting", country: "United Arab Emirates", port: "Jebel Ali", quantity: 2, message: "Do you have two of the same model?", status: "quoted", notes: [{ at: t(1), text: "Sent quote for 1 unit, checking a second machine with supplier." }], created_at: t(3) },
  { ref: "SAK-2610-9012", type: "inquiry", product_id: null, product_title: "", name: "Thanh Nguyen", email: "thanh@vnearthworks.example", phone: "+84 90 000 0000", company: "VN Earthworks", country: "Vietnam", port: "Hai Phong", quantity: 1, message: "Looking for a 20t excavator under $30k. What do you have coming in?", status: "contacted", notes: [], created_at: t(6) },
  { ref: "SAK-2610-5540", type: "order", product_id: null, product_title: "Sinotruk HOWO Heavy Dump Truck", name: "Joseph Mwangi", email: "joseph@mwangiquarry.example", phone: "+254 700 000 0000", company: "Mwangi Quarry", country: "Kenya", port: "Mombasa", quantity: 3, message: "", status: "deposit_paid", notes: [{ at: t(8), text: "Deposit received 50%. Booking vessel for 3 units." }], created_at: t(12) },
];
