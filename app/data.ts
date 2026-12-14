export type Category =
  | "daily-scooter" | "comfort-scooter" | "sport-scooter" | "adventure-scooter" | "big-bike" | "manual-scooter" | "car";

export type Filter = "all" | Category;

export type IconName =
  | "helmet" | "key" | "fuel" | "license" | "calendar" | "pin" | "wrench"
  | "shield" | "phone" | "mail" | "clock" | "check" | "star" | "arrow"
  | "menu" | "close" | "facebook" | "whatsapp" | "plus";

export interface Motorcycle {
  id: string;
  name: string;
  category: Category;
  cc: number;
  transmission: string;
  fuel: string;
  rate?: number;
  status?: "coming-soon";
  desc: string;
  details: string[];
  img: string;
  alt: string;
}

export interface QuickRate {
  label: string;
  h12: number;
  h24: number;
}

export interface DepositTier {
  period: string;
  amount: number;
  note: string;
}

export interface RateRow {
  label: string;
  daily: number;
  discount: string;
  deposits: DepositTier[];
}

export interface Addon { name: string; price: string }

export interface Policy { title: string; text: string }

export interface Faq { q: string; a: string }

export interface Testimonial {
  name: string;
  bike: string;
  length: string;
  rating: number;
  quote: string;
  span: "lg" | "md" | "sm";
}

export interface Step { title: string; text: string; icon: IconName }

export interface Stat { id: string; value: number; decimals: number; suffix: string; label: string }

export interface Requirement { title: string; text: string }

export interface WhyItem { title: string; text: string; icon: IconName }

export interface NavItem { label: string; href: string }

export interface InquiryFields {
  name: string;
  email: string;
  phone: string;
  bike: string;
  period: string;
  destination: string;
  address: string;
  message: string;
}

export type Fulfillment = "pickup" | "delivery";

export type FormStatus = "idle" | "sending" | "sent" | "error";

export const px = (id: number, w = 1200): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const pin = (path: string): string => `https://i.pinimg.com/${path}`;

export const IMAGES = {
  hero: px(2887804, 1600), // motorcycle parked on open road, water view
  about: "/m&dSouth/aboutUs.jpg", // brand poster with the three scooters
  inclusion: "/m&dSouth/inclusion.jpg", // helmets, raincoats, phone cover and holder
  acceptedIds: "/m&dSouth/acceptableID.jpeg", // acceptable IDs poster
  foreignReq: "/m&dSouth/foreignRequirments.jpeg", // foreign nationals requirements poster
  why: px(5661487, 1000), // parked Motorcycle with helmet
  click: pin("736x/8e/af/db/8eafdb52cf5eb81317bc54864a1060fa.jpg"),
  pcx: pin("736x/b1/21/95/b121952373d56053d3aac8c4433e48a5.jpg"),
  aerox: pin("736x/99/75/d3/9975d3dd9a0a5f52733a8576bd4b1e5b.jpg"),
  fazzio: pin("736x/18/2d/a3/182da3e81e10da32f73ec38f60f805f3.jpg"),
  adv: pin("736x/dd/d6/e7/ddd6e76269cc347fffce4f237c36a912.jpg"),
  nmax: pin("1200x/b9/41/d3/b941d315ee7287af9bcfca077cb80fda.jpg"),
  lexi: pin("736x/cd/11/d6/cd11d6f2043b6d3caadfd1edf2249e1b.jpg"),
  sniper: pin("1200x/02/b7/df/02b7df6f50af7583762f04628db9e29b.jpg"),
  giorno: pin("736x/52/40/ef/5240ef74898fb7ef4d4b133bba71b98c.jpg"),
  click160: pin("1200x/31/1b/73/311b7318b8ddd75c58afd45f95f84ba4.jpg"),
  ninja: pin("736x/fa/44/48/fa44485359e992702393ed0ac176f40b.jpg"),
};

export const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID;

export const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID;

export const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_ID;

export const CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

export const NAV: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Our Motorcycles", href: "#fleet" },
  { label: "Rates", href: "#rates" },
  { label: "Requirements", href: "#requirements" },
  { label: "How to Rent", href: "#how" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "helmet", title: "Helmet included", text: "Helmet included : For both rider and backride" },
  { icon: "shield", title: "No hidden fees", text: "Deposit and rate told upfront" },
  { icon: "clock", title: "Pickup from 7 AM", text: "Open until 10 PM on weekdays" },
  { icon: "calendar", title: "Daily rates from ₱500", text: "Weekly and monthly discounts" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  "daily-scooter": "Daily Scooter",
  "comfort-scooter": "Comfort Scooter",
  "sport-scooter": "Sport Scooter",
  "adventure-scooter": "Adventure Scooter",
  "big-bike": "Big Bike",
  "manual-scooter": "Manual Scooter",
  car: "Car",
};

export const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "daily-scooter", label: "Daily Scooters" },
  { id: "comfort-scooter", label: "Comfort Scooters" },
  { id: "sport-scooter", label: "Sport Scooters" },
  { id: "adventure-scooter", label: "Adventure Scooters" },
  { id: "big-bike", label: "Big Bikes" },
  { id: "manual-scooter", label: "Manual Scooters" },
];

export const MOTORCYCLES: Motorcycle[] = [
  {
    id: "click125",
    name: "Honda Click 125 V3 Black",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 500,
    desc: "Lightweight, fuel-efficient, and easy to maneuver. Perfect for daily commutes, quick errands, and exploring the city.",
    details: ["Under-seat storage fits a helmet","Unli Mileage within NCR","Deposit ₱250, Refundable","3 days rent 10% off only for daily rate."],
    img: IMAGES.click,
    alt: "Honda Click 125 V3 in black, parked on a city street",
  },
  {
    id: "pcx160",
    name: "Honda PCX 160 White",
    category: "comfort-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 700,
    desc: "A premium scooter offering a comfortable ride, spacious storage, and smooth performance. Ideal for city cruising and longer journeys.",
    details: ["30-liter under-seat storage","Unli Mileage within NCR","Deposit ₱250, Refundable","3 days rent 10% off only for daily rate."],
    img: IMAGES.pcx,
    alt: "Honda PCX 160 in white, parked outdoors",
  },
  {
    id: "aerox155",
    name: "Yamaha Aerox 155 Black Blue",
    category: "sport-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    rate: 700,
    desc: "Sporty styling meets powerful performance. Perfect for riders who want a more aggressive look and an exciting riding experience.",
    details: ["Spacious under-seat storage","Unli Mileage within NCR","Deposit ₱250, Refundable","3 days rent 10% off only for daily rate."],
    img: IMAGES.aerox,
    alt: "Yamaha Aerox 155 in black and blue",
  },
  {
    id: "fazzio",
    name: "Yamaha Mio Fazzio",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "Stylish, lightweight, and easy to ride. A great choice for casual city rides, quick errands, and everyday adventures.",
    details: [],
    img: IMAGES.fazzio,
    alt: "Yamaha Mio Fazzio scooter",
  },
  {
    id: "adv160",
    name: "Honda ADV 160",
    category: "adventure-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "Built for comfort and versatility, with an adventure-inspired design. Great for city commutes and exploring different roads.",
    details: [],
    img: IMAGES.adv,
    alt: "Honda ADV 160 adventure scooter",
  },
  {
    id: "nmax155",
    name: "Yamaha NMAX",
    category: "comfort-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A comfortable maxi-scooter with smooth performance and spacious seating. Ideal for longer rides, daily commutes, and weekend trips.",
    details: [],
    img: IMAGES.nmax,
    alt: "Yamaha NMAX maxi scooter",
  },
  {
    id: "lexi155",
    name: "Yamaha Lexi 155",
    category: "comfort-scooter",
    cc: 155,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sleek maxi-scooter with a 155cc Blue Core VVA engine, built for smooth, efficient rides around the city and beyond.",
    details: [],
    img: IMAGES.lexi,
    alt: "Yamaha Lexi 155 scooter",
  },
  {
    id: "sniper155",
    name: "Yamaha Sniper 155",
    category: "manual-scooter",
    cc: 155,
    transmission: "6-speed manual",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sporty underbone with sharp handling and punchy performance, great for riders who want a more engaging city ride.",
    details: [],
    img: IMAGES.sniper,
    alt: "Yamaha Sniper 155 underbone motorcycle",
  },
  {
    id: "giorno",
    name: "Honda Giorno",
    category: "daily-scooter",
    cc: 125,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A stylish retro-modern scooter that’s compact, fuel-efficient, and easy to ride for everyday city trips.",
    details: [],
    img: IMAGES.giorno,
    alt: "Honda Giorno scooter",
  },
  {
    id: "click160",
    name: "Honda Click 160",
    category: "daily-scooter",
    cc: 157,
    transmission: "Automatic",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A sporty, powerful scooter with a 157cc eSP+ engine for confident daily rides and weekend trips around town.",
    details: [],
    img: IMAGES.click160,
    alt: "Honda Click 160 scooter",
  },
  {
    id: "ninja400",
    name: "Kawasaki Ninja 400",
    category: "big-bike",
    cc: 399,
    transmission: "6-speed manual",
    fuel: "Gasoline",
    status: "coming-soon",
    desc: "A lightweight sport bike with thrilling twin-cylinder power, built for confident rides on open roads.",
    details: [],
    img: IMAGES.ninja,
    alt: "Kawasaki Ninja 400 sport bike",
  },
];

export const QUICK_RATES: QuickRate[] = [
  { label: "Click", h12: 500, h24: 700 },
  { label: "PCX and Aerox", h12: 800, h24: 1000 },
  { label: "Peek Season / In demand", h12: 900, h24: 1200 },
];

export const RATES: RateRow[] = [
  {
    label: "Click 125",
    daily: 700,
    discount: "Weekly and Monthly — 10% off discount",
    deposits: [
      { period: "Daily", amount: 250, note: "No down payment needed" },
      { period: "Weekly", amount: 500, note: "50% down payment" },
      { period: "Monthly", amount: 1000, note: "50% down payment" },
    ],
  },
  {
    label: "PCX and Aerox",
    daily: 1000,
    discount: "Weekly and Monthly — 10% off discount",
    deposits: [
      { period: "Daily", amount: 250, note: "No down payment needed" },
      { period: "Weekly", amount: 1000, note: "50% down payment" },
      { period: "Monthly", amount: 1500, note: "50% down payment" },
    ],
  },
];

export const INCLUSIONS: string[] = [
  "1–2 helmets (depending on unit availability)",
  "Motorcycle key",
  "OR/CR copy",
  "Basic motorcycle safety inspection",
  "Free phone holder",
  "Free 2 disposable raincoats",
  "Free phone plastic cover for rainy weather",
];

export const ADDONS: Addon[] = [
  { name: "Couple Waterproof Raincoat Jacket and Pants", price: "₱180" },
  { name: "Couple Waterproof Thickened Poncho Raincoat", price: "₱200" },
];

export const POLICIES: Policy[] = [
  { title: "Fuel", text: "Fuel is not included in the rental fee. All motorcycles must be returned with the same fuel level as upon pickup. A fixed charge of ₱100 per missing fuel bar will apply upon return." },
  { title: "Late return", text: "Late returns are subject to a charge of ₱150 per hour beyond the agreed return time. Approved rental extensions are subject to an additional ₱200 extension fee, plus the applicable rental rate. All extensions must be approved by M&D South Motorental and are subject to availability." },
  { title: "Provincial charge", text: "Provincial charges apply to destinations outside our standard service area. Rates depend on the destination, distance, motorcycle type, and rental duration. All provincial trips and destinations must be declared and approved before pickup. Additional charges may apply for unapproved destination changes." },
  { title: "Relocation", text: "Unauthorized relocation or destination changes without prior approval are subject to a charge of ₱5 per kilometer, calculated from the originally approved destination to the unauthorized destination. All destination changes must be reported to and approved by M&D South Motorental." },
];

export const REQUIREMENTS: Requirement[] = [
  { title: "Valid Driver’s License", text: "Must have a valid Philippine or international driver’s license with a motorcycle restriction. Minimum age 18 above." },
  { title: "One Government ID", text: "Submit one valid government-issued ID in addition to your driver’s license. Please refer below for acceptable IDs." },
  { title: "Passport for Foreign Guests", text: "Foreign renters must provide a valid passport and their accommodation details. See below Foreign Nationals Section." },
  { title: "Security Deposit", text: "A refundable security deposit is required and will be returned after the unit passes inspection." },
  { title: "Rental Payment", text: "Full rental payment is required upon pickup. We accept Cash, GCash, Maya, and Bank transfer." },
  { title: "Return Condition", text: "Return the motorcycle on time, with the same fuel level and no new damage. All keys and accessories must be returned." },
];

export const RENTAL_PERIODS: string[] = [
  "12 hours",
  "24 hours",
  "48 hours",
  "3 days – 5 days",
  "7 days",
  "25 days",
];

export const WHY: WhyItem[] = [
  { title: "Affordable rates", text: "Daily rates start at ₱500. Rent for a week and the seventh day is on us.", icon: "calendar" },
  { title: "Well-maintained Motorcycles", text: "Every Motorcycle gets an oil, brake and tire check before it goes out, and a wash when it comes back.", icon: "wrench" },
  { title: "An easy process", text: "Send an inquiry, confirm the Motorcycle and dates, bring your documents. Pickup takes about 15 minutes.", icon: "key" },
  { title: "Flexible rental periods", text: "From one day to one month. Delivery and early pickup in nearby cities on request.", icon: "clock" },
  { title: "Support while you ride", text: "Call or message us during the rental. If something goes wrong on the road, someone picks up.", icon: "phone" },
];

export const STEPS: Step[] = [
  { title: "Choose your motorcycle", text: "Browse the fleet and pick a Motorcycle that fits your trip and your license.", icon: "helmet" },
  { title: "Send us an inquiry", text: "Tell us the Motorcycle, your dates and how many riders. Use the form below, call or message.", icon: "mail" },
  { title: "Confirm details with the shop", text: "We reply with the rate, deposit and pickup time. Nothing is charged online.", icon: "license" },
  { title: "Pick up your motorcycle", text: "Show your documents, check the Motorcycle with us, take the keys and go.", icon: "key" },
];

export const STATS: Stat[] = [
  { id: "bikes", value: 18, decimals: 0, suffix: "", label: "Motorcycles in the fleet" },
  { id: "renters", value: 2400, decimals: 0, suffix: "+", label: "Happy renters" },
  { id: "years", value: 6, decimals: 0, suffix: "", label: "Years operating" },
  { id: "rating", value: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
];

export const TESTIMONIALS: Testimonial[] = [
  { name: "Daniel R.", bike: "Honda Click 125i", length: "5 days", rating: 5, span: "lg", quote: "I messaged in the morning and collected the Motorcycle that afternoon. The helmet fit, the tank was full, and my deposit was back before dinner." },
  { name: "Marielle S.", bike: "Yamaha NMAX 155", length: "1 month", rating: 5, span: "md", quote: "I rent monthly instead of buying. When the rear brake started to squeal they swapped the Motorcycle the same day." },
  { name: "Kenji T.", bike: "Royal Enfield Himalayan 411", length: "3 days", rating: 5, span: "sm", quote: "Rode to Tagaytay and back. I picked up a nail on the way and the roadside number answered in minutes." },
  { name: "Paolo and Ana", bike: "Yamaha Sniper 155", length: "Weekend", rating: 4, span: "sm", quote: "Clean Motorcycle and fair price. Pickup on Saturday took a while because of the queue, but the staff were friendly about it." },
  { name: "Chris L.", bike: "Honda CB500X", length: "1 week", rating: 5, span: "sm", quote: "Clear terms, no surprise charges at return. They walked around the Motorcycle with me and noted every scratch first." },
];

export const FAQS: Faq[] = [
  { q: "Can tourists rent a motorcycle?", a: "Yes. Bring your passport and a valid license. A foreign license is accepted for up to 90 days after arrival if it carries a motorcycle class; otherwise bring an International Driving Permit." },
  { q: "What happens if the Motorcycle breaks down?", a: "Call the number on your contact card. We give basic roadside help within Las Piñas, Parañaque, Muntinlupa and Cavite, and swap the Motorcycle if it cannot be fixed on the spot. Punctures from road debris are your cost." },
  { q: "Can I take the Motorcycle on a ferry?", a: "Scooters and underbones can go on roll-on ferries on most Luzon routes if you tell us your route before you rent. Big Motorcycles stay on the main island. Ferry fares are yours." },
  { q: "What if I return late?", a: "You get a one-hour grace period. After that it is ₱100 per hour on scooters and underbones and ₱250 per hour on big Motorcycles, capped at one extra day. Message us if you are running behind and we will work it out." },
  { q: "Is there a mileage limit?", a: "150 km per day on scooters and underbones, 200 km per day on big Motorcycles. Extra kilometers are ₱5 each. Weekly and monthly rentals use the same daily allowance, added up." },
  { q: "How do I get my deposit back?", a: "We inspect the Motorcycle with you at return. If it is in the same condition and fuel level, the full deposit goes back the same day by cash or GCash." },
  { q: "Can I ride with a passenger?", a: "Yes, up to two people on any Motorcycle. A second helmet is ₱50 per day. The rider named on the rental must hold the license." },
  { q: "I have never ridden a manual. Which Motorcycle should I choose?", a: "Take a scooter. Automatics are the easiest to learn, and we will happily go over the controls with you at pickup." },
];

export const CONTACT = {
  address: "250 Samson Compound, Visda Apartment, Las Pinas, Metro Manila, Philippines, 1740",
  addressShort: "FXGG+RPP Visda Apartment, Las Piñas, Metro Manila",
  phone: "0968-255-6584",
  tel: "+639682556584",
  email: "mdsouthmotorental@gmail.com",
  facebook: "https://www.facebook.com/share/1EKVeXWtom/?mibextid=wwXIfr",
  whatsapp: "https://wa.me/639682556584",
  hours: [
    { day: "Monday to Friday", time: "7:00AM to 10:00PM" },
    { day: "Saturday and Sunday", time: "5:00AM to 12:00AM" },
  ],
};

export const INQUIRY_EMAIL = "mdsouthmotorental@gmail.com";
