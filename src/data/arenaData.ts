export interface Tournament {
  slug: string;
  title: string;
  game: string;
  category: "PC" | "Console";
  status: "Registration Open" | "Filling Fast" | "Upcoming";
  date: string;
  timing: string;
  location: string;
  maxTeamMembers: number;
  teamFormat: string;
  entryFee: string;
  prizePool: string;
  slotsRemaining: string;
  bannerImage: string;
  description: string;
  procedure: string[];
  rules: string[];
  faqs: { question: string; answer: string }[];
}

export const WHATSAPP_NUMBER = "923001234567"; // Replace with actual DHA Phase 6 arena WhatsApp number

export const ARENA_LOCATIONS = [
  {
    id: "pc-arena",
    badge: "PC ESPORTS ARENA",
    title: "Deadshot PC Arena — Flagship",
    address: "2nd Floor, Plot 14-C, Bukhari Commercial Lane 8, DHA Phase 6, Karachi",
    hours: "2:00 PM – 4:00 AM (Daily)",
    stations: "30 Pro Gaming Rigs + 5v5 Private Bootcamp Room",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.8415!2d67.068!3d24.798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ3JzUyLjgiTiA2N8KwMDQnMDQuOCJF!5e0!3m2!1sen!2spk!4v1700000000000",
    directionsUrl: "https://maps.google.com/?q=Bukhari+Commercial+DHA+Phase+6+Karachi",
  },
  {
    id: "console-arena",
    badge: "CONSOLE & VIP LOUNGE",
    title: "Deadshot Console Arena",
    address: "Mezzanine Floor, Building 28-C, Ittehad Commercial Lane 4, DHA Phase 6, Karachi",
    hours: "3:00 PM – 3:00 AM (Daily)",
    stations: "12 PS5 Pro Pods (4K 120Hz OLED) + VIP Recliner Lounge",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.9512!2d67.072!3d24.794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ3JzM4LjQiTiA2N8KwMDQnMTkuMiJF!5e0!3m2!1sen!2spk!4v1700000000001",
    directionsUrl: "https://maps.google.com/?q=Ittehad+Commercial+DHA+Phase+6+Karachi",
  },
];

export const RIG_SPECS = [
  {
    tier: "STANDARD COMPETITIVE ZONE",
    tag: "240Hz Esports Ready",
    price: "PKR 350 / hr",
    specs: [
      { label: "GPU", value: "NVIDIA GeForce RTX 4070 12GB" },
      { label: "CPU", value: "Intel Core i7-14700K (5.6 GHz)" },
      { label: "Monitor", value: "27\" BenQ ZOWIE 240Hz 0.5ms DyAc+" },
      { label: "RAM & Storage", value: "32GB DDR5 6000MHz • 2TB NVMe Gen4" },
      { label: "Peripherals", value: "Logitech G Pro X Superlight • HyperX Cloud II" },
    ],
  },
  {
    tier: "VIP 5v5 BOOTCAMP ROOM",
    tag: "360Hz Tournament Grade",
    price: "PKR 550 / hr",
    featured: true,
    specs: [
      { label: "GPU", value: "NVIDIA GeForce RTX 4080 Super 16GB" },
      { label: "CPU", value: "AMD Ryzen 7 7800X3D" },
      { label: "Monitor", value: "24.5\" ASUS ROG Swift 360Hz OLED" },
      { label: "RAM & Storage", value: "64GB DDR5 6400MHz • 4TB NVMe Gen4" },
      { label: "Peripherals", value: "Wooting 60HE+ • Razer Viper V3 Pro • Soundproof Booth" },
    ],
  },
  {
    tier: "CONSOLE ARENA PODS",
    tag: "4K 120FPS Next-Gen",
    price: "PKR 500 / hr",
    specs: [
      { label: "Console", value: "PlayStation 5 Pro (2TB SSD)" },
      { label: "Display", value: "55\" LG C4 4K 120Hz OLED TV" },
      { label: "Controllers", value: "DualSense Edge Pro Controllers (Up to 4 Players)" },
      { label: "Audio", value: "Sony Pulse Elite 3D Wireless Headsets" },
      { label: "Seating", value: "Custom Leather Gaming Recliners & Snack Service" },
    ],
  },
];

export const SERVICES = [
  {
    title: "High-FPS PC & Console Sessions",
    description:
      "Walk-in or reserve hourly slots with zero-throttling dual-ISP fiber routing (12ms Middle East ping).",
    icon: "Monitor",
  },
  {
    title: "5v5 Team Bootcamps",
    description:
      "Private soundproof scrim rooms equipped with strategy whiteboards, coach desks, and tournament-spec rigs.",
    icon: "Users",
  },
  {
    title: "LAN Tournaments & Watch Parties",
    description:
      "Weekly cash-prize brackets, live shoutcasting, and big-screen Majors/Champions watch nights.",
    icon: "Trophy",
  },
  {
    title: "Gaming Fuel Café",
    description:
      "Loaded fries, smash burgers, specialty cold brews, and energy drinks delivered straight to your station.",
    icon: "Coffee",
  },
];

export const TESTIMONIALS = [
  {
    name: "Zainab Tariq",
    handle: "Valorant Immortal • DHA Phase 6",
    quote:
      "Easily the cleanest setup in Karachi. 360Hz monitors in the bootcamp room feel unreal and the ping to Bahrain servers never spikes.",
  },
  {
    name: "Hamza Siddiqui",
    handle: "CS2 Team Captain • Team Apex",
    quote:
      "We scrimmed here for two weeks before our university LAN. Zero hardware hiccups, chilled AC even during load-shedding, and top-tier peripherals.",
  },
  {
    name: "Bilal Ahmed",
    handle: "Tekken 8 & EA FC Regular",
    quote:
      "The Console Arena in Ittehad Commercial is our weekend spot. 55-inch OLEDs with DualSense Edge controllers make local matches intense.",
  },
];

export const TOURNAMENTS: Tournament[] = [
  {
    slug: "karachi-valorant-showdown-s4",
    title: "Karachi Valorant Showdown — Season 4",
    game: "Valorant",
    category: "PC",
    status: "Registration Open",
    date: "Saturday, December 19, 2026",
    timing: "3:00 PM – 11:00 PM PKT",
    location: "Deadshot PC Arena — Bukhari Commercial, DHA Phase 6, Karachi",
    maxTeamMembers: 6,
    teamFormat: "5 Main Players + 1 Optional Substitute",
    entryFee: "PKR 3,500 per team",
    prizePool: "PKR 100,000 + Deadshot Arena Merch & Free Bootcamp Hours",
    slotsRemaining: "6 of 16 Teams Left",
    bannerImage:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=80",
    description:
      "Karachi's premier 5v5 LAN Valorant tournament. Compete on 240Hz & 360Hz ZOWIE/ROG setups in a double-elimination bracket with live finals casting.",
    procedure: [
      "Click 'Register Team' and submit your team name, captain WhatsApp number, and Riot IDs for all 5–6 members.",
      "Receive payment instructions (JazzCash, SadaPay, Raast, or On-Site Cash at Bukhari Commercial) within 2 hours.",
      "Complete entry fee payment within 24 hours to lock your bracket seed.",
      "Check in at the PC Arena desk 45 minutes prior to your scheduled Round 1 match.",
    ],
    rules: [
      "All matches are played on Mumbai/Bahrain servers using standard Competitive Tournament Mode.",
      "Group stage matches are Best-of-1 (BO1); Semi-Finals and Grand Finals are Best-of-3 (BO3).",
      "Players may bring personal mice, keyboards, and headsets; drivers must be approved by tournament admins.",
      "Any form of toxicity, smurfing, or unauthorized third-party software results in immediate disqualification.",
      "A 10-minute grace period applies after scheduled match time before a forfeit is issued.",
    ],
    faqs: [
      {
        question: "Can we register without a 6th substitute player?",
        answer: "Yes. A minimum of 5 players is required; the 6th substitute slot is optional.",
      },
      {
        question: "Are peripherals provided by the arena?",
        answer:
          "Yes, every station includes Logitech G Pro X mice, mechanical keyboards, and HyperX headsets, though you are welcome to bring your own gear.",
      },
      {
        question: "Is the entry fee refundable if our team cancels?",
        answer:
          "Full refunds are available up to 72 hours before tournament start. Within 72 hours, you may transfer your slot to another roster.",
      },
    ],
  },
  {
    slug: "tekken-8-iron-fist-karachi",
    title: "Deadshot Iron Fist: Tekken 8 LAN",
    game: "Tekken 8",
    category: "Console",
    status: "Filling Fast",
    date: "Sunday, December 27, 2026",
    timing: "4:00 PM – 10:00 PM PKT",
    location: "Deadshot Console Arena — Ittehad Commercial, DHA Phase 6, Karachi",
    maxTeamMembers: 1,
    teamFormat: "1v1 Solo Double Elimination",
    entryFee: "PKR 1,000 per player",
    prizePool: "PKR 40,000 Cash + Custom Arcade Stick Skin",
    slotsRemaining: "4 of 32 Slots Left",
    bannerImage:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80",
    description:
      "Step into the Console Arena for Karachi's fiercest 1v1 Tekken 8 tournament on PS5 Pro and 120Hz OLED displays.",
    procedure: [
      "Fill out the registration form or message our WhatsApp desk with your Fighter Tag and controller preference.",
      "Pay the PKR 1,000 entry fee via Raast/Bank Transfer or in person at our Ittehad Commercial branch.",
      "Arrive 30 minutes early for controller button-check and bracket seeding.",
    ],
    rules: [
      "Standard TWT (Tekken World Tour) ruleset: 3/5 rounds per game, 60-second timer, Random Stage Select.",
      "Double Elimination format: Winners/Losers/Grand Finals are Best-of-5 (FT3); earlier rounds are Best-of-3 (FT2).",
      "Players may bring PS5-compatible fightsticks, hitboxes, or DualSense controllers (must disconnect Bluetooth after matches).",
    ],
    faqs: [
      {
        question: "Are leverless/Hitbox controllers allowed?",
        answer: "Yes, all PS5-native or tournament-legal Brooks-converted leverless controllers are permitted.",
      },
      {
        question: "Are spectators allowed at the Console Arena?",
        answer: "Yes! Spectators enter free with complimentary seating in the lounge area.",
      },
    ],
  },
  {
    slug: "cs2-dha-winter-clash",
    title: "CS2 DHA Winter Clash 5v5",
    game: "Counter-Strike 2",
    category: "PC",
    status: "Upcoming",
    date: "Saturday, January 9, 2027",
    timing: "2:00 PM – 11:30 PM PKT",
    location: "Deadshot PC Arena — Bukhari Commercial, DHA Phase 6, Karachi",
    maxTeamMembers: 6,
    teamFormat: "5 Main Players + 1 Coach/Sub",
    entryFee: "PKR 4,000 per team",
    prizePool: "PKR 120,000 Cash Pool",
    slotsRemaining: "11 of 16 Teams Left",
    bannerImage:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1400&q=80",
    description:
      "MR12 competitive Counter-Strike 2 LAN tournament on dedicated local low-latency servers in DHA Phase 6.",
    procedure: [
      "Register your 5-man squad online with Steam64 IDs.",
      "Confirm payment via WhatsApp verification.",
      "Join the captains' Discord/WhatsApp group for map veto schedules.",
    ],
    rules: [
      "Active Duty Map Pool with Premier Veto system.",
      "MR12 regulation with OT enabled (MR3, $10,000 start money).",
      "Zero tolerance for VAC-banned accounts within the last 2 years.",
    ],
    faqs: [
      {
        question: "Is it played on local LAN servers?",
        answer: "Yes, we host dedicated 128-subtick local LAN servers for zero-ping competitive play.",
      },
    ],
  },
];