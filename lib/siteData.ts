export const brand = {
  name: "Parliament Chai",
  tagline: "Let's have tea — because there's more to talk about.",
  phones: ["+91 95208 41958", "+91 95570 11395"],
  whatsapp: "919520841958", // primary WhatsApp number, digits only with country code
  email: "parliamentchai@gmail.com",
  website: "www.parliament-chai.com",
  instagram: "https://instagram.com/parliamentchai",
  shop: {
    label: "Shop",
    lines: [
      "Shop No. 1, Chakan – Ambethan Road,",
      "Devadmala, Chakan, Pune,",
      "Maharashtra – 410501",
    ],
  },
  headOffice: {
    label: "Head Office",
    lines: ["Ramganga, Vihar,", "Near Sales Tax Office Moradabad U.P."],
  },
  hours: "Open all days",
  stats: { states: "5+", outlets: "170+" },
};

export type Product = {
  slug: string;
  name: string;
  tag: string;
  price: string;
  image: string;
};

export const products: Product[] = [
  {
    slug: "special-parliament-chai",
    name: "Special Parliament Chai",
    tag: "The house motion — our signature blend, hand-brewed in clay.",
    price: "",
    image: "/images/menu/special-parliament-chai.jpeg",
  },
  {
    slug: "jaggery-masala-chai",
    name: "Gud Masala Chai",
    tag: "Sweetened with jaggery, spiced the house way.",
    price: "",
    image: "/images/menu/jaggery-masala-chai.jpeg",
  },
  {
    slug: "jaggery-elaichi-chai",
    name: "Gud Elaichi Chai",
    tag: "Jaggery and hand-crushed cardamom. Passed unanimously.",
    price: "",
    image: "/images/menu/jaggery-elaichi-chai.jpeg",
  },
  {
    slug: "ginger-chai",
    name: "Adrak Chai",
    tag: "Fresh ginger, brewed strong for the morning session.",
    price: "",
    image: "/images/menu/ginger-chai.jpeg",
  },
  {
    slug: "black-tea",
    name: "Black Tea",
    tag: "No milk, no fuss — straight to the point.",
    price: "",
    image: "/images/menu/black-tea-branded.jpeg",
  },
  {
    slug: "green-tea",
    name: "Green Tea",
    tag: "Light and clean, for the health-conscious member.",
    price: "",
    image: "/images/menu/green-tea.jpeg",
  },
  {
    slug: "lemon-tea",
    name: "Lemon Tea",
    tag: "Citrusy and light, hot or iced.",
    price: "",
    image: "/images/menu/lemon-tea.jpeg",
  },
  {
    slug: "hot-coffee",
    name: "Hot Coffee",
    tag: "Hot, whipped, house-style.",
    price: "",
    image: "/images/menu/hot-coffee.jpeg",
  },
  {
    slug: "dahi-lassi",
    name: "Parliament Dahi Lassi",
    tag: "Chilled, creamy, topped with pistachio.",
    price: "",
    image: "/images/menu/dahi-lassi.jpeg",
  },
  {
    slug: "jeera-cooler",
    name: "Parliament Jeera",
    tag: "Cumin-spiced cooler with mint, over ice.",
    price: "",
    image: "/images/menu/jeera-drink.jpeg",
  },
  {
    slug: "nimbu-pani",
    name: "Nimbu Pani",
    tag: "Classic lemon water, the session cooler.",
    price: "",
    image: "/images/menu/nimbu-pani.jpeg",
  },
  {
    slug: "vada-pav",
    name: "Vada Pav",
    tag: "The evening session favourite.",
    price: "",
    image: "/images/menu/vada-pav-branded.jpeg",
  },
];

export const mapQuery = encodeURIComponent(
  "Shop No 1, Chakan-Ambethan Road, Devadmala, Chakan, Pune, Maharashtra 410501"
);

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  blurb: string;
  phone?: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    slug: "suhail",
    name: "Mr. Suhail Pasha",
    role: "CEO",
    blurb:
      "Our CEO , coordinating franchise onboarding and support across every state we operate in.",
    image: "/images/team/Suhail.jpeg",
  },
  {
    slug: "noor",
    name: "Mr. Noor",
    role: "Pune Head Office",
    blurb:
      "Runs point from the Pune head office, coordinating franchise onboarding and support across every state we operate in.",
    phone: "+91 92587 97602",
    image: "/images/team/Noor.jpeg",
  },
  {
    slug: "ali-khan",
    name: "Dr. Ali Khan",
    role: "Manager, Uttar Pradesh",
    blurb:
      "Oversees Parliament Chai's operations across Uttar Pradesh, working closely with franchise partners on the ground.",
    image: "/images/team/ali-khan.jpeg",
  },
  {
    slug: "anadil-pasha",
    name: "Mr. Anadil Pasha",
    role: "Chief Master Tea · 10 Years Experience",
    blurb:
      "Our chief tea master, with a decade of experience behind the counter — keeps the house recipe consistent at every outlet.",
    image: "/images/team/anadil-pasha.jpeg",
  },
  {
    slug: "javed-beg",
    name: "Mr. Javed Beg",
    role: "Uttar Pradesh Manager",
    blurb:
      "Supports outlet launches and day-to-day operations for Parliament Chai partners across Uttar Pradesh.",
    image: "/images/team/javed-beg.jpeg",
  },
  {
    slug: "burhan",
    name: "Mr. Burhan",
    role: "Delhi Office Manager",
    blurb:
      "Manages the Delhi office and supports franchise operations across the National Capital Region.",
    image: "/images/team/burhan.jpeg",
  },
];

export type FranchisePackage = {
  name: string;
  investment: string;
  note?: string;
  highlights: string[];
};

export const franchisePackages: FranchisePackage[] = [
  {
    name: "Starting Package",
    investment: "₹2,51,000",
    note: "Transport charge extra",
    highlights: [
      "3D LED board (10×4) & lollypop board with pipe",
      "Bhatti burner, brass patila & Parliament thermal flask",
      "50 pcs branding Parliament cups",
      "Recipe chai materials — approx. 3,000 cups",
      "Gud Elaichi, Lemon Tea, Special Parliament Chai, Coffee & Green Tea stock",
      "Branding & promotional materials included",
    ],
  },
  {
    name: "Other Package",
    investment: "₹2,51,000+",
    note: "One-time, non-refundable",
    highlights: [
      "Complete ready-to-start setup — LED & lollypop boards, service counter, bhatti",
      "1,000 pcs kulhad, thermos, tea pans & lemon tea cups",
      "48 pcs branding cups, 2 branded T-shirts",
      "Raw material stock — 500 litre chai capacity",
      "5-day training program by a company trainer",
      "Brand support & recognition from day one",
    ],
  },
];

export const franchiseCoverage = {
  states: ["Maharashtra", "Madhya Pradesh", "Karnataka", "Gujarat", "Haryana"],
  outlets: "170+",
};

export const profitTable = [
  { cups: "1 cup", profit: "₹8" },
  { cups: "10 cups", profit: "₹80" },
  { cups: "50 cups", profit: "₹400" },
  { cups: "100 cups", profit: "₹800" },
];
