import { IMG } from "./images";
import type { Lead, Product, Settings } from "./types";

export const DEFAULT_SETTINGS: Settings = {
  company: "SAK Exporters",
  tagline: "Machinery, vehicles and auto parts from anywhere, delivered to your port.",
  phone: "+86 21 0000 0000",
  whatsapp: "8613800000000",
  email: "sales@sakexporters.com",
  address: "Shanghai, China — full office address to be added",
  hours: "Mon–Sat, 9:00–18:00 (China Standard Time)",
  hero_title: "Excavators, loaders and trucks — straight from China to your site.",
  hero_sub:
    "Browse real machines with real prices. Tell us where you are, we handle inspection, paperwork and shipping.",
  announcement:
    "Machines and vehicles come with an inspection report and video before you pay the balance. Parts are fitment-checked against your VIN.",
  deposit_percent: 50,
  payment_terms:
    "Machines and vehicles: 50% deposit confirms your order and reserves the unit; the remaining 50% is paid before release for shipping. Parts: paid in full on the proforma invoice. Prices are FOB the port of origin unless a C&F / CIF quote is requested.",
  freight_table: [
    "# Country | Port | Car | SUV / van | Small machine | Large machine | Parts US$ per kg | Pre-shipment inspection required",
    "Kenya | Mombasa | 1350 | 1650 | 2900 | 5400 | 9 | yes",
    "Tanzania | Dar es Salaam | 1400 | 1700 | 3000 | 5600 | 9 | no",
    "Uganda | Mombasa (transit Kampala) | 1950 | 2300 | 3900 | 7200 | 11 | yes",
    "Zambia | Dar es Salaam (transit Lusaka) | 2300 | 2700 | 4400 | 8000 | 12 | no",
    "Nigeria | Lagos (Apapa) | 1500 | 1850 | 3300 | 6200 | 10 | no",
    "Ghana | Tema | 1450 | 1800 | 3200 | 6000 | 10 | no",
    "Cameroon | Douala | 1700 | 2050 | 3500 | 6500 | 11 | no",
    "DR Congo | Matadi | 1900 | 2300 | 3800 | 7000 | 12 | no",
    "South Africa | Durban | 1300 | 1600 | 2800 | 5200 | 9 | no",
    "Mozambique | Maputo | 1400 | 1700 | 3000 | 5600 | 10 | yes",
    "United Arab Emirates | Jebel Ali | 800 | 950 | 1800 | 3400 | 6 | no",
    "Pakistan | Karachi | 900 | 1100 | 2000 | 3800 | 6 | no",
    "Bangladesh | Chittagong | 950 | 1150 | 2100 | 3900 | 7 | no",
    "Sri Lanka | Colombo | 900 | 1100 | 2000 | 3700 | 7 | no",
    "Philippines | Manila | 700 | 850 | 1500 | 2900 | 5 | no",
    "Mongolia | Tianjin (rail to Ulaanbaatar) | 1600 | 1900 | 3200 | 6000 | 9 | no",
    "Chile | Valparaíso | 1700 | 2000 | 3400 | 6400 | 11 | no",
    "Jamaica | Kingston | 1800 | 2150 | 3600 | 6800 | 12 | yes",
  ].join("\n"),
  insurance_percent: 1.5,
  inspection_fee: 250,
  payment_days: 7,
  shipping_schedule: [
    "# Vessel | From | To | ETD | ETA",
    "RoRo sailing A | Yokohama, Japan | Mombasa, Kenya | 2026-12-12 | 2027-01-09",
    "RoRo sailing B | Shanghai, China | Dar es Salaam, Tanzania | 2026-12-15 | 2027-01-10",
    "RoRo sailing C | Jebel Ali, UAE | Mombasa, Kenya | 2026-12-18 | 2026-12-30",
    "Container sailing D | Qingdao, China | Lagos (Apapa), Nigeria | 2026-12-20 | 2027-02-01",
    "RoRo sailing E | Bangkok, Thailand | Durban, South Africa | 2026-12-22 | 2027-01-19",
    "Container sailing F | Busan, South Korea | Tema, Ghana | 2027-01-04 | 2027-02-12",
    "RoRo sailing G | Hamburg, Germany | Douala, Cameroon | 2027-01-06 | 2027-01-28",
    "RoRo sailing H | Yokohama, Japan | Karachi, Pakistan | 2027-01-08 | 2027-02-02",
  ].join("\n"),
  bank_details: "Bank transfer (T/T) in US dollars. Our bank details are printed on your proforma invoice — never pay to a personal account, and call us if anyone sends you different details.",
  invoice_bank: "",
};

const t = (d: number) => new Date(Date.now() - d * 86400000).toISOString();

type Seed = Omit<Product, "id" | "created_at">;

const TERMS_STD =
  "FOB China port. 50% deposit to reserve, 50% balance before release for shipping. Inspection report and video walk-around supplied before balance payment.";

export const SEED_MACHINERY: Seed[] = [
  {
    slug: "komatsu-pc200-8-2016", title: "Komatsu PC200-8 Crawler Excavator", category: "Excavators", brand: "Komatsu", model: "PC200-8",
    year: 2016, condition: "Used", hours: 6800, location: "Shanghai, China", price_usd: 31500, price_note: "FOB Shanghai",
    description: "Well-kept 20-tonne class excavator, the workhorse of road and site work. Original paint on the boom, new track shoes fitted this year, hydraulics tested under load. Ready to ship in one 40ft flat rack or RoRo.",
    terms: TERMS_STD, specs: { "Operating weight": "19,800 kg", Engine: "Komatsu SAA6D107E-1, 110 kW", "Bucket capacity": "0.8–1.0 m³", "Max dig depth": "6.62 m", "Undercarriage": "Approx. 70% remaining" },
    images: [IMG["komatsu-pc200"]], status: "available", featured: true,
  },
  {
    slug: "komatsu-pc60-7-2014", title: "Komatsu PC60-7 Mini Excavator", category: "Excavators", brand: "Komatsu", model: "PC60-7",
    year: 2014, condition: "Used", hours: 4200, location: "Qingdao, China", price_usd: 14800, price_note: "FOB Qingdao",
    description: "Compact 6-tonne digger for trenching, utilities and tight yards. Fits inside a 40ft HC container with the boom folded, so shipping is cheap.",
    terms: TERMS_STD, specs: { "Operating weight": "5,900 kg", Engine: "Komatsu 4D95, 36 kW", "Bucket capacity": "0.22 m³", "Max dig depth": "4.0 m" },
    images: [IMG["komatsu-pc60"]], status: "available", featured: true,
  },
  {
    slug: "komatsu-pc138us-8-2015", title: "Komatsu PC138US-8 Short-Tail Excavator", category: "Excavators", brand: "Komatsu", model: "PC138US-8",
    year: 2015, condition: "Used", hours: 5100, location: "Tianjin, China", price_usd: 26900, price_note: "FOB Tianjin",
    description: "Short tail-swing 13-tonne excavator — the one to buy for city roads and working next to walls. Clean cab, A/C working.",
    terms: TERMS_STD, specs: { "Operating weight": "13,500 kg", Engine: "Komatsu SAA4D107E-1, 74 kW", "Bucket capacity": "0.5 m³", "Max dig depth": "6.0 m" },
    images: [IMG["komatsu-pc138"]], status: "available", featured: false,
  },
  {
    slug: "caterpillar-330d-2013", title: "Caterpillar 330D Excavator", category: "Excavators", brand: "Caterpillar", model: "330D",
    year: 2013, condition: "Used", hours: 9400, location: "Shanghai, China", price_usd: 38500, price_note: "FOB Shanghai",
    description: "30-tonne class machine for quarry and heavy earthmoving. Engine and pump rebuilt at 8,000 hours with receipts available.",
    terms: TERMS_STD, specs: { "Operating weight": "30,500 kg", Engine: "Cat C9 ACERT, 180 kW", "Bucket capacity": "1.6 m³", "Max dig depth": "7.3 m" },
    images: [IMG.cat330], status: "available", featured: true,
  },
  {
    slug: "jcb-js220lc-2018", title: "JCB JS220LC Tracked Excavator", category: "Excavators", brand: "JCB", model: "JS220LC",
    year: 2018, condition: "Used", hours: 3600, location: "Guangzhou, China", price_usd: 36000, price_note: "FOB Guangzhou",
    description: "Low-hour 22-tonne long-carriage excavator, still on its first set of tracks. One owner, full service history.",
    terms: TERMS_STD, specs: { "Operating weight": "22,300 kg", Engine: "Isuzu AQ-4HK1X, 129 kW", "Max dig depth": "6.7 m" },
    images: [IMG.jcb], status: "reserved", featured: false,
  },
  {
    slug: "komatsu-d65-bulldozer-2012", title: "Komatsu D65 Bulldozer", category: "Bulldozers", brand: "Komatsu", model: "D65EX-16",
    year: 2012, condition: "Used", hours: 8200, location: "Tianjin, China", price_usd: 42000, price_note: "FOB Tianjin",
    description: "20-tonne dozer with straight-tilt blade and ripper. Good for road building, land clearing and mine support. Undercarriage rebuilt in 2022.",
    terms: TERMS_STD, specs: { "Operating weight": "20,500 kg", Engine: "Komatsu SAA6D125E-5, 138 kW", Blade: "Semi-U tilt", Ripper: "Included" },
    images: [IMG["dozer-komatsu"]], status: "available", featured: false,
  },
  {
    slug: "liebherr-pr736-2016", title: "Liebherr PR 736 Crawler Dozer", category: "Bulldozers", brand: "Liebherr", model: "PR 736",
    year: 2016, condition: "Used", hours: 5600, location: "Shanghai, China", price_usd: 118000, price_note: "FOB Shanghai",
    description: "Hydrostatic dozer, very smooth to operate and cheap to run. Ideal for fine grading and heavy push work.",
    terms: TERMS_STD, specs: { "Operating weight": "32,000 kg", Drive: "Hydrostatic", Engine: "Liebherr D936 L A6, 220 kW" },
    images: [IMG["dozer-liebherr"]], status: "available", featured: false,
  },
  {
    slug: "caterpillar-950k-wheel-loader-2017", title: "Caterpillar 950K Wheel Loader", category: "Wheel Loaders", brand: "Caterpillar", model: "950K",
    year: 2017, condition: "Used", hours: 7300, location: "Shanghai, China", price_usd: 62000, price_note: "FOB Shanghai",
    description: "Strong 3.5 m³ loader for aggregates, ports and yards. New tyres fitted, quick-coupler included.",
    terms: TERMS_STD, specs: { "Operating weight": "18,500 kg", Engine: "Cat C7.1, 168 kW", "Bucket capacity": "3.5 m³", Tyres: "23.5R25, new" },
    images: [IMG["loader-cat"]], status: "available", featured: true,
  },
  {
    slug: "sinotruk-howo-mining-dump-2019", title: "Sinotruk HOWO Heavy Dump Truck", category: "Dump Trucks", brand: "Sinotruk", model: "HOWO",
    year: 2019, condition: "Used", hours: null, location: "Qingdao, China", price_usd: 54000, price_note: "FOB Qingdao",
    description: "Heavy-duty dump truck built for quarry and mine haulage. Reinforced body, spare parts for Sinotruk are easy to find across Africa and Asia.",
    terms: TERMS_STD, specs: { Mileage: "62,000 km", Configuration: "6x4", Engine: "Sinotruk, 400 hp", Body: "Reinforced, 25 m³" },
    images: [IMG.howo], status: "available", featured: true,
  },
  {
    slug: "lovol-lt90-rigid-dump-2021", title: "Lovol LT90 Rigid Dump Truck", category: "Dump Trucks", brand: "Lovol", model: "LT90",
    year: 2021, condition: "Used", hours: 3100, location: "Tianjin, China", price_usd: 79000, price_note: "FOB Tianjin",
    description: "Off-highway rigid dump truck, low hours, still under original paint. Shipped by break-bulk.",
    terms: TERMS_STD, specs: { Payload: "~90 t class", Hours: "3,100" },
    images: [IMG.lovol], status: "available", featured: false,
  },
  {
    slug: "mercedes-arocs-tipper-2018", title: "Mercedes-Benz Arocs Tipper", category: "Dump Trucks", brand: "Mercedes-Benz", model: "Arocs 4145",
    year: 2018, condition: "Used", hours: null, location: "Shanghai, China", price_usd: 48500, price_note: "FOB Shanghai",
    description: "8x4 tipper with steel body, popular for construction hauling. Left-hand drive.",
    terms: TERMS_STD, specs: { Mileage: "118,000 km", Configuration: "8x4", Gearbox: "Automatic" },
    images: [IMG.arocs], status: "available", featured: false,
  },
  {
    slug: "liebherr-ltm-1500-mobile-crane", title: "Liebherr LTM 1500-8.1 Mobile Crane", category: "Cranes", brand: "Liebherr", model: "LTM 1500-8.1",
    year: 2014, condition: "Used", hours: 6100, location: "Shanghai, China", price_usd: 640000, price_note: "FOB Shanghai · price negotiable",
    description: "500-tonne all-terrain crane for major lifting projects. Full inspection certificates and load test records available.",
    terms: TERMS_STD + " Heavy-lift: shipping quoted separately.", specs: { "Max capacity": "500 t", Axles: "8", "Main boom": "84 m" },
    images: [IMG["crane-ltm"]], status: "available", featured: false,
  },
  {
    slug: "case-580-super-l-backhoe-2014", title: "Case 580 Super L Backhoe Loader", category: "Backhoe Loaders", brand: "Case", model: "580 Super L",
    year: 2014, condition: "Used", hours: 5400, location: "Guangzhou, China", price_usd: 21500, price_note: "FOB Guangzhou",
    description: "Classic backhoe for small contractors — digs, loads, carries. Simple to repair anywhere in the world.",
    terms: TERMS_STD, specs: { "Operating weight": "7,300 kg", Drive: "4WD", "Max dig depth": "4.4 m" },
    images: [IMG.backhoe], status: "available", featured: false,
  },
  {
    slug: "bobcat-t650-2019", title: "Bobcat T650 Compact Track Loader", category: "Skid Steer Loaders", brand: "Bobcat", model: "T650",
    year: 2019, condition: "Used", hours: 2400, location: "Qingdao, China", price_usd: 27800, price_note: "FOB Qingdao",
    description: "Compact track loader with bucket. Low hours, tracks about 80% left. Two fit in one 40ft container.",
    terms: TERMS_STD, specs: { "Operating weight": "3,900 kg", "Rated load": "1,090 kg", Tracks: "~80% remaining" },
    images: [IMG.bobcat], status: "available", featured: false,
  },
];

const CAR_TERMS = "FOB port of origin. 50% deposit to reserve, 50% balance before release for shipping. Photos, video walk-around and condition report supplied before balance payment.";
const PART_TERMS = "Paid in full on the proforma invoice. Ships by courier, or consolidated with your vehicle / machine. Fitment is checked against your VIN or part number before dispatch.";

export const SEED_AUTO: Seed[] = [
  {
    slug: "toyota-land-cruiser-300-zx-2022", title: "Toyota Land Cruiser 300 ZX", category: "SUVs & 4x4", brand: "Toyota", model: "Land Cruiser 300",
    year: 2022, condition: "Used", hours: null, location: "Dubai, UAE", price_usd: 84500, price_note: "FOB Jebel Ali",
    description: "GCC-spec Land Cruiser 300 ZX, one owner, full dealer service history. Twin-turbo V6, 10-speed automatic, all options. No accident history; comes with a full condition report and video walk-around.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "38000", "Engine (cc)": "3346", Transmission: "Automatic", Fuel: "Diesel", Drive: "4WD", Steering: "Left", Seats: "7", Doors: "5", "Exterior color": "Pearl white", "Model code": "FJA300", "Chassis no.": "JTMAB3FJ5N4000000", Registration: "2022/03", Dimensions: "4985×1980×1925", "Weight (kg)": "2630",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Navigation, Reverse camera, Leather seats, Sunroof, Alloy wheels, Cruise control, Keyless entry, Push start, Bluetooth, Parking sensors, Third-row seats" },
    images: [IMG.lc300, IMG.lc300b, IMG.lc300i], status: "available", featured: true,
  },
  {
    slug: "toyota-hilux-2-8-gd6-double-cab-2020", title: "Toyota Hilux 2.8 GD-6 Double Cab 4x4", category: "Pickups & Vans", brand: "Toyota", model: "Hilux",
    year: 2020, condition: "Used", hours: null, location: "Bangkok, Thailand", price_usd: 26900, price_note: "FOB Laem Chabang",
    description: "The pickup that keeps working anywhere. Manual gearbox, diff lock, tow bar and canopy rails. Right-hand drive, Thai-built, ideal for East and Southern Africa.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "64000", "Engine (cc)": "2755", Transmission: "Manual", Fuel: "Diesel", Drive: "4WD", Steering: "Right", Seats: "5", Doors: "4", "Exterior color": "Silver", "Model code": "GUN126", "Chassis no.": "MR0HA3CD800000000", Registration: "2020/07", "Weight (kg)": "2100",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Reverse camera, Alloy wheels, Bluetooth, Tow bar" },
    images: [IMG.hilux], status: "available", featured: true,
  },
  {
    slug: "toyota-rav4-hybrid-2019", title: "Toyota RAV4 2.5 Hybrid AWD", category: "SUVs & 4x4", brand: "Toyota", model: "RAV4",
    year: 2019, condition: "Used", hours: null, location: "Yokohama, Japan", price_usd: 21400, price_note: "FOB Yokohama",
    description: "Japanese-market RAV4 hybrid with E-Four all-wheel drive. Very economical, auction grade 4.5, interior B. Export certificate and translated auction sheet provided.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "52000", "Engine (cc)": "2487", Transmission: "CVT", Fuel: "Hybrid", Drive: "AWD", Steering: "Right", Seats: "5", Doors: "5", "Exterior color": "Grey metallic", "Model code": "AXAH54", "Chassis no.": "AXAH54-0000000", Registration: "2019/05", "Weight (kg)": "1690",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Navigation, Reverse camera, Alloy wheels, Cruise control, Keyless entry, Push start, Bluetooth" },
    images: [IMG.rav4], status: "available", featured: true,
  },
  {
    slug: "honda-cr-v-1-5-turbo-2018", title: "Honda CR-V 1.5 Turbo", category: "SUVs & 4x4", brand: "Honda", model: "CR-V",
    year: 2018, condition: "Used", hours: null, location: "Yokohama, Japan", price_usd: 15800, price_note: "FOB Yokohama",
    description: "Comfortable family SUV with a frugal 1.5 turbo. Clean interior, two keys, recent service. Right-hand drive.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "71000", "Engine (cc)": "1498", Transmission: "CVT", Fuel: "Petrol", Drive: "2WD", Steering: "Right", Seats: "5", Doors: "5", "Exterior color": "White", "Model code": "RW1", "Chassis no.": "RW1-1000000", Registration: "2018/09",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Navigation, Reverse camera, Alloy wheels, Cruise control, Keyless entry, Push start" },
    images: [IMG.crv, IMG.crv2], status: "available", featured: false,
  },
  {
    slug: "mercedes-benz-sprinter-316-cdi-2018", title: "Mercedes-Benz Sprinter 316 CDI Panel Van", category: "Pickups & Vans", brand: "Mercedes-Benz", model: "Sprinter",
    year: 2018, condition: "Used", hours: null, location: "Hamburg, Germany", price_usd: 19900, price_note: "FOB Hamburg",
    description: "High-roof long-wheelbase panel van, German service book, new brakes and tyres. Ready for cargo or conversion.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "142000", "Engine (cc)": "2143", Transmission: "Manual", Fuel: "Diesel", Drive: "2WD", Steering: "Left", Seats: "3", Doors: "4", "Exterior color": "White", "Model code": "906", "Chassis no.": "WDB9066331S000000", Registration: "2018/02",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Bluetooth, Parking sensors" },
    images: [IMG.sprinter], status: "reserved", featured: false,
  },
  {
    slug: "nissan-patrol-y62-le-2019", title: "Nissan Patrol Y62 5.6 V8 LE", category: "SUVs & 4x4", brand: "Nissan", model: "Patrol",
    year: 2019, condition: "Used", hours: null, location: "Dubai, UAE", price_usd: 41500, price_note: "FOB Jebel Ali",
    description: "GCC-spec Patrol LE Platinum with the 5.6 V8. Agency maintained, both keys, no off-road damage. Left-hand drive.",
    terms: CAR_TERMS,
    specs: { "Mileage (km)": "96000", "Engine (cc)": "5552", Transmission: "Automatic", Fuel: "Petrol", Drive: "4WD", Steering: "Left", Seats: "8", Doors: "5", "Exterior color": "Black", "Model code": "Y62", "Chassis no.": "JN8AY2NY0K9000000", Registration: "2019/04",
      Features: "Air conditioning, Power steering, Power windows, ABS, Airbags, Navigation, Reverse camera, Leather seats, Sunroof, Alloy wheels, Cruise control, Keyless entry, Push start, Bluetooth, Parking sensors, Third-row seats" },
    images: [IMG.patrol, IMG.patrol2], status: "available", featured: false,
  },
  // ---------- parts ----------
  {
    slug: "toyota-oil-filter-90915-yzzd4", title: "Toyota Genuine Oil Filter 90915-YZZD4", category: "Filters & Service Parts", brand: "Toyota", model: "90915-YZZD4",
    year: null, condition: "New", hours: null, location: "Dubai, UAE", price_usd: 9.5, price_note: "per piece · 10+ pieces",
    description: "Genuine Toyota spin-on oil filter for diesel engines. Sold per piece; box quantities available. Ships by courier or with your vehicle.",
    terms: PART_TERMS,
    specs: { "Part number": "90915-YZZD4", "Cross-reference": "90915-YZZD2", Fits: "Toyota Hilux 2005–2024; Toyota Fortuner 2005–2024; Toyota Land Cruiser Prado 2009–2023; Toyota HiAce 2005–2024", "Part condition": "New – genuine OEM", "Brand / maker": "Toyota", "Weight (kg)": "0.4", "Quantity available": "240" },
    images: [IMG.oilfilter], status: "available", featured: false,
  },
  {
    slug: "toyota-front-brake-pads-04465-0k290", title: "Toyota Front Brake Pad Set 04465-0K290", category: "Brakes & Suspension", brand: "Toyota", model: "04465-0K290",
    year: null, condition: "New", hours: null, location: "Dubai, UAE", price_usd: 38, price_note: "per axle set",
    description: "Genuine front disc brake pad set for the current-generation Hilux and Fortuner. Includes shims.",
    terms: PART_TERMS,
    specs: { "Part number": "04465-0K290", Fits: "Toyota Hilux 2015–2024; Toyota Fortuner 2015–2024", "Part condition": "New – genuine OEM", "Brand / maker": "Toyota", "Weight (kg)": "1.6", "Quantity available": "60" },
    images: [IMG.brakes], status: "available", featured: true,
  },
  {
    slug: "toyota-1gd-ftv-engine-used", title: "Toyota 1GD-FTV 2.8 Diesel Engine (complete)", category: "Engines & Transmissions", brand: "Toyota", model: "1GD-FTV",
    year: 2019, condition: "Used", hours: null, location: "Yokohama, Japan", price_usd: 3950, price_note: "FOB Yokohama",
    description: "Complete used engine with injectors, turbo and ECU, removed from a low-mileage vehicle. Compression tested; test video available before payment.",
    terms: PART_TERMS,
    specs: { "Engine code": "1GD-FTV", Fits: "Toyota Hilux 2015–2024; Toyota Fortuner 2015–2024; Toyota Land Cruiser Prado 2015–2023; Toyota HiAce 2017–2024", "Part condition": "Used – genuine", "Brand / maker": "Toyota", "Mileage (km)": "58000", "Weight (kg)": "260", "Quantity available": "3" },
    images: [IMG.engine], status: "available", featured: true,
  },
  {
    slug: "hyundai-tucson-headlamp-left-2016", title: "Hyundai Tucson LED Headlamp Assembly (left)", category: "Body & Lighting", brand: "Hyundai", model: "Tucson headlamp",
    year: null, condition: "New", hours: null, location: "Busan, South Korea", price_usd: 185, price_note: "per piece",
    description: "Complete headlamp assembly, left-hand side, for the third-generation Tucson. Check the part number on your old unit or send us your VIN.",
    terms: PART_TERMS,
    specs: { "Part number": "92101-D3100", Fits: "Hyundai Tucson 2016–2018", "Part condition": "New – genuine OEM", "Brand / maker": "Hyundai Mobis", "Weight (kg)": "4.5", "Quantity available": "8" },
    images: [IMG.headlamp], status: "available", featured: false,
  },
  {
    slug: "alternator-12v-130a-toyota-1gd", title: "Alternator 12V 130A for Toyota 1GD / 2GD", category: "Electrical", brand: "Toyota", model: "27060-0E090",
    year: null, condition: "New", hours: null, location: "Guangzhou, China", price_usd: 145, price_note: "per piece",
    description: "Quality aftermarket alternator, plug-and-play replacement for the 1GD and 2GD diesel engines. 12-month warranty.",
    terms: PART_TERMS,
    specs: { "Part number": "27060-0E090", Fits: "Toyota Hilux 2015–2024; Toyota Fortuner 2015–2024", "Part condition": "New – aftermarket", "Brand / maker": "Aftermarket (OE quality)", "Weight (kg)": "6.8", "Quantity available": "25" },
    images: [IMG.alternator], status: "available", featured: false,
  },
  {
    slug: "front-shock-absorbers-hilux-pair", title: "Front Shock Absorbers (pair) — Toyota Hilux", category: "Brakes & Suspension", brand: "KYB", model: "Excel-G",
    year: null, condition: "New", hours: null, location: "Yokohama, Japan", price_usd: 96, price_note: "per pair",
    description: "Gas-filled twin-tube front shocks, a direct replacement for the original units. Sold as a pair.",
    terms: PART_TERMS,
    specs: { "Part number": "KYB-341712", Fits: "Toyota Hilux 2015–2024", "Part condition": "New – aftermarket", "Brand / maker": "KYB", "Weight (kg)": "4.2", "Quantity available": "40" },
    images: [IMG.shock], status: "available", featured: false,
  },
];

export const SEED_LEADS: Omit<Lead, "id">[] = [
  { ref: "SAK-2611-4821", type: "order", product_id: null, product_title: "Komatsu PC200-8 Crawler Excavator", name: "Samuel Okoye", email: "samuel@okoyebuild.example", phone: "+234 802 000 0000", company: "Okoye Building Ltd", country: "Nigeria", port: "Apapa, Lagos", quantity: 1, message: "Need it shipped before January. Please send CIF quote.", status: "new", notes: [], created_at: t(0.2) },
  { ref: "SAK-2611-3307", type: "order", product_id: null, product_title: "Caterpillar 950K Wheel Loader", name: "Hassan Al-Mansoori", email: "hassan@almansoori.example", phone: "+971 50 000 0000", company: "Al Mansoori Contracting", country: "United Arab Emirates", port: "Jebel Ali", quantity: 2, message: "Do you have two of the same model?", status: "quoted", notes: [{ at: t(1), text: "Sent quote for 1 unit, checking a second machine with supplier." }], created_at: t(3) },
  { ref: "SAK-2610-9012", type: "inquiry", product_id: null, product_title: "", name: "Thanh Nguyen", email: "thanh@vnearthworks.example", phone: "+84 90 000 0000", company: "VN Earthworks", country: "Vietnam", port: "Hai Phong", quantity: 1, message: "Looking for a 20t excavator under $30k. What do you have coming in?", status: "contacted", notes: [], created_at: t(6) },
  { ref: "SAK-2612-PQ7K2M", type: "part_request", product_id: null, product_title: "", name: "Grace Mutua", email: "grace@mutuamotors.example", phone: "+254 711 000 000", company: "Mutua Motors", country: "Kenya", port: "Mombasa", quantity: 2, message: "VIN: MR0HA3CD800000000\nPart number: 48510-0K540\nVehicle: Toyota Hilux 2020\nNeed: front shock absorbers, genuine if possible.", status: "new", notes: [], created_at: t(0.5) },
  { ref: "SAK-2610-5540", type: "order", product_id: null, product_title: "Sinotruk HOWO Heavy Dump Truck", name: "Joseph Mwangi", email: "joseph@mwangiquarry.example", phone: "+254 700 000 0000", company: "Mwangi Quarry", country: "Kenya", port: "Mombasa", quantity: 3, message: "", status: "deposit_paid", notes: [{ at: t(8), text: "Deposit received 50%. Booking vessel for 3 units." }], created_at: t(12) },
];

export const SEED_PRODUCTS: Seed[] = [...SEED_AUTO, ...SEED_MACHINERY];
