// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Events, times & venues come from the client's itinerary sheet
//  (design/ITINERARY FOR COLLATERAL - TAPAN & RAJVI.xlsx, 450 guests).
//  Anything marked DUMMY (menu dishes, map pins) is a
//  placeholder until the client sends finals.
//  Times are India Standard Time (+05:30).
// ─────────────────────────────────────────────────────────────

// The address printed in the room QR codes. Double-check spelling before printing!
export const siteUrl = "https://tapanandrajvi.vercel.app";

export const couple = {
  bride: "Rajvi",
  groom: "Tapan",
  initials: "TR",
  families: "Bhatu & Chavda Family",
  motif: "/img/motif.webp", // gold paisley on maroon, from the invitation
  location: "ITC Mementos, Udaipur",
  dateLine: "26 · 27 · 28 January 2027",
  welcome: "We wish you a pleasant & memorable stay",
};

export const contacts = [
  { label: "Wedding Planner", sub: "RSVP & any help", phone: "+91 81417 78000", icon: "heart" },
];

// DUMMY map links: every venue points at the hotel until exact pins arrive.
export const HOTEL_MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("ITC Mementos, Udaipur")}`;

export const venues = {
  itcLobby: { name: "ITC Lobby", area: "ITC Mementos", icon: "home", map: HOTEL_MAP },
  newLawn: { name: "New Lawn", area: "Phase 2 · ITC Mementos", icon: "palm", map: HOTEL_MAP },
  udaiPavilion: { name: "Udai Pavilion", area: "ITC Mementos", icon: "crown", map: HOTEL_MAP },
  magicalGarden: { name: "Magical Garden", area: "ITC Mementos", icon: "flower", map: HOTEL_MAP },
  poolSide: { name: "Pool Side", area: "ITC Mementos", icon: "lotus", map: HOTEL_MAP },
  frangipani: { name: "Frangipani Lawn", area: "ITC Mementos", icon: "lotus", map: HOTEL_MAP },
  gardenExtension: { name: "Magical Garden Extension", area: "ITC Mementos", icon: "flower", map: HOTEL_MAP },
  itcBridge: { name: "ITC Bridge", area: "ITC Mementos", icon: "garland", map: HOTEL_MAP },
  magicalForest: { name: "Magical Forest", area: "ITC Mementos", icon: "trees", map: HOTEL_MAP },
  resortLobby: { name: "Resort Lobby", area: "ITC Mementos", icon: "luggage", map: HOTEL_MAP },
};

// Each day: art = arch banner cropped from that day's invitation page,
// tone = that page's colour (olive / turmeric / maroon), toneInk = title colour on it.
// Each event: t = start (local IST "HH:MM"), end = optional finish, onwards = shows "onwards" after the time,
// tone = optional colour for the event's icon tile; poster = the banner art for a main ceremony
// (cropped from the invitation PSD); posterTitle = the name on the poster when it differs
// from the event's; posterInk = its colour where gold won't read (posterInkDark = a dark one);
// posterMid = how far down the picture it is centred.
export const days = [
  {
    id: "d1",
    date: "2027-01-26",
    day: "26",
    sup: "th",
    month: "Jan 2027",
    weekday: "Tuesday",
    title: "Mehendi ki Shaam",
    art: "/img/day-mehendi.webp",
    tone: "var(--color-olive)",
    toneInk: "var(--color-gold-soft)",
    events: [
      { t: "16:00", title: "Welcome Hi-Tea", venue: "itcLobby", icon: "tea", meal: "hitea" },
      { t: "19:00", onwards: true, title: "Mehendi ki Shaam", note: "Followed by dinner", venue: "newLawn", icon: "flower", poster: "/img/psd/day-mehendi.webp", posterInk: "#fff4dc", posterMid: "42%", tone: "var(--color-olive)", meal: "dinner" },
    ],
  },
  {
    id: "d2",
    date: "2027-01-27",
    day: "27",
    sup: "th",
    month: "Jan 2027",
    weekday: "Wednesday",
    title: "Haldi & Garba Utsav",
    art: "/img/day-haldi.webp",
    tone: "var(--color-turmeric)",
    toneInk: "#5a2508",
    events: [
      { t: "07:30", title: "Breakfast", venue: "udaiPavilion", icon: "breakfast", meal: "breakfast" },
      { t: "09:00", title: "Mandap Muhrat", venue: "magicalGarden", icon: "diya", poster: "/img/psd/day-haldi.webp", posterTitle: "Mandap Muhrat & Haldi", posterInk: "#5a2508", posterInkDark: true, tone: "var(--color-turmeric)" },
      { t: "11:00", title: "Haldi", venue: "magicalGarden", icon: "tilak", tone: "var(--color-turmeric)" },
      { t: "12:30", title: "Lunch", venue: "magicalGarden", icon: "lunch", meal: "lunch" },
      { t: "16:30", title: "Hi-Tea", venue: "poolSide", icon: "tea", meal: "hitea" },
      { t: "19:00", onwards: true, title: "Garba Utsav", note: "Followed by dinner", venue: "frangipani", icon: "sparkle", poster: "/img/psd/day-garba.webp", tone: "var(--color-teal)", meal: "dinner" },
    ],
  },
  {
    id: "d3",
    date: "2027-01-28",
    day: "28",
    sup: "th",
    month: "Jan 2027",
    weekday: "Thursday",
    title: "Shubh Vivah",
    art: "/img/psd/day-vivah.webp",
    posterMid: "47%",
    tone: "var(--color-primary)",
    toneInk: "var(--color-gold-soft)",
    events: [
      { t: "07:30", title: "Breakfast", venue: "udaiPavilion", icon: "breakfast", meal: "breakfast" },
      { t: "12:00", title: "Lunch", venue: "udaiPavilion", icon: "lunch", meal: "lunch" },
      { t: "15:00", title: "Safa Bandhi & Baraat Procession", note: "Shubh Vivah", venue: "gardenExtension", icon: "procession", tone: "var(--color-primary)" },
      { t: "15:00", title: "Hi-Tea", venue: "gardenExtension", icon: "tea", meal: "hitea" },
      { t: "16:30", end: "17:30", title: "Varmala", note: "Shubh Vivah", venue: "itcBridge", icon: "garland", tone: "var(--color-primary)" },
      { t: "17:30", title: "Baraat Swagat & Var Bediyu", note: "Shubh Vivah", venue: "magicalForest", icon: "door", tone: "var(--color-primary)" },
      { t: "18:00", title: "Hast Melap", note: "Followed by dinner", venue: "magicalForest", icon: "fire", tone: "var(--color-primary)", meal: "dinner" },
      { t: "21:32", title: "Vidaai", venue: "magicalForest", icon: "heart", tone: "var(--color-primary)" },
    ],
  },
  {
    id: "d4",
    date: "2027-01-29",
    day: "29",
    sup: "th",
    month: "Jan 2027",
    weekday: "Friday",
    title: "Checkout\nWith Bags Full\nOf Memories",
    art: "/img/psd/day-farewell.webp",
    posterMid: "52%",
    posterLeading: 1.6, // three lines here: give them room to breathe
    tone: "var(--color-primary)",
    toneInk: "var(--color-gold-soft)",
    events: [
      { t: "07:30", title: "Breakfast", venue: "udaiPavilion", icon: "breakfast", meal: "breakfast", tone: "var(--color-primary)" },
      { t: "11:00", title: "Checkout", venue: "resortLobby", icon: "luggage" },
    ],
  },
];

// DUMMY dishes: placeholders until the client sends the real menus (meal times & venues are real).
// tags: "jain" = Jain option available, "live" = live counter
export const menus = {
  d1: [
    {
      meal: "Welcome Hi-Tea", time: "16:00 onwards", venue: "itcLobby",
      sections: [
        { name: "Chaat Corner", items: ["Pani puri", "Dahi bhalla", "Raj kachori"] },
        { name: "Bites", items: ["Mini samosas", "Dhokla", "Masala chai & cookies"] },
      ],
      tags: ["live"],
    },
    {
      meal: "Dinner · Mehendi ki Shaam", time: "19:00 onwards", venue: "newLawn",
      sections: [
        { name: "Rajasthani", items: ["Dal baati churma", "Gatte ki sabzi", "Ker sangri", "Bajre ki roti"] },
        { name: "Chaat & Live", items: ["Pav bhaji (live)", "Aloo tikki chaat", "Dabeli"] },
        { name: "Dessert", items: ["Ghevar", "Kulfi falooda", "Paan station"] },
      ],
      tags: ["jain", "live"],
    },
  ],
  d2: [
    {
      meal: "Breakfast", time: "07:30 onwards", venue: "udaiPavilion",
      sections: [
        { name: "Indian", items: ["Poha with sev & pomegranate", "Methi thepla & chunda", "Aloo paratha with white butter"] },
        { name: "Continental", items: ["Pancakes & waffles", "Croissants", "Cut fruits & yogurt"] },
        { name: "Beverages", items: ["Masala chai", "Filter coffee", "Fresh juices"] },
      ],
      tags: ["jain", "live"],
    },
    {
      meal: "Lunch", time: "12:30 onwards", venue: "magicalGarden",
      sections: [
        { name: "Kathiyawadi", items: ["Sev tameta", "Ringan no olo", "Bajra rotla with gud & ghee", "Kadhi khichdi"] },
        { name: "Dessert", items: ["Basundi", "Malpua"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Hi-Tea", time: "16:30 onwards", venue: "poolSide",
      sections: [
        { name: "Snacks", items: ["Mirchi vada", "Pyaaz kachori", "Fafda jalebi", "Masala chai"] },
      ],
      tags: [],
    },
    {
      meal: "Dinner · Garba Utsav", time: "19:00 onwards", venue: "frangipani",
      sections: [
        { name: "Street Food", items: ["Dabeli & vada pav", "Pani puri (live)", "Chole kulche"] },
        { name: "Indian", items: ["Paneer makhani", "Dal tadka", "Veg biryani", "Naan & kulcha"] },
        { name: "Dessert", items: ["Jalebi with rabdi (live)", "Gelato station"] },
      ],
      tags: ["jain", "live"],
    },
  ],
  d3: [
    {
      meal: "Breakfast", time: "07:30 onwards", venue: "udaiPavilion",
      sections: [
        { name: "Indian", items: ["Puri bhaji", "Idli & chutneys", "Upma & sheera"] },
        { name: "Continental", items: ["French toast", "Granola bar", "Fresh fruit platter"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Lunch", time: "12:00 onwards", venue: "udaiPavilion",
      sections: [
        { name: "Marwari Feast", items: ["Panchmel dal", "Papad mangodi ki sabzi", "Missi roti", "Jeera rice"] },
        { name: "Dessert", items: ["Moong dal halwa", "Rasgulla"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Hi-Tea", time: "15:00 onwards", venue: "gardenExtension",
      sections: [
        { name: "Snacks", items: ["Kachori & chutneys", "Khandvi", "Masala chai & coffee"] },
      ],
      tags: [],
    },
    {
      meal: "Dinner · Shubh Vivah", time: "18:00 onwards", venue: "magicalForest",
      sections: [
        { name: "Royal Indian", items: ["Shahi paneer", "Dal Bukhara", "Subz dum biryani", "Assorted tandoori breads"] },
        { name: "Global", items: ["Mezze platter", "Risotto (live)", "Asian stir-fry"] },
        { name: "Dessert", items: ["Kesar jalebi (live)", "Wedding cake", "Paan station"] },
      ],
      tags: ["jain", "live"],
    },
  ],
  d4: [
    {
      meal: "Breakfast", time: "07:30 onwards", venue: "udaiPavilion",
      sections: [
        { name: "Indian", items: ["Aloo paratha", "Poha & jalebi", "Masala chai"] },
        { name: "Continental", items: ["Eggs to order", "Breads & preserves", "Fresh fruit"] },
      ],
      tags: ["jain"],
    },
  ],
};

export const mealLabels = { jain: "Jain option", live: "Live counter" };
