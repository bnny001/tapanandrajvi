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
  newLawn: { name: "Emerald Forest", area: "Phase 2 · ITC Mementos", icon: "palm", map: HOTEL_MAP },
  udaiPavilion: { name: "Udai Pavilion", area: "Mementos Hub · ITC Mementos", icon: "crown", place: "4", map: HOTEL_MAP },
  magicalGarden: { name: "Magical Garden", area: "ITC Mementos", icon: "flower", place: "2", map: HOTEL_MAP },
  poolSide: { name: "Pool Side", area: "ITC Mementos", icon: "lotus", place: "5", map: HOTEL_MAP },
  frangipani: { name: "Frangipani Lawn", area: "ITC Mementos", icon: "lotus", place: "9", map: HOTEL_MAP },
  gardenExtension: { name: "Magical Garden Extension", area: "ITC Mementos", icon: "flower", place: "2", map: HOTEL_MAP },
  itcBridge: { name: "ITC Bridge", area: "ITC Mementos", icon: "garland", place: "bridge", map: HOTEL_MAP },
  magicalForest: { name: "Magical Forest", area: "ITC Mementos", icon: "trees", place: "3", map: HOTEL_MAP },
  resortLobby: { name: "Resort Lobby", area: "ITC Mementos", icon: "luggage", place: "1", map: HOTEL_MAP },
};

// The resort map on the Venues page: the aerial photo from the hotel's villa-allotment sheet
// ("Updated Floor Plan.pdf", page 1). x / y = where each place sits on the photo, in %.
// A venue above points at its place with `place`; a place without a number (no) is not in
// the hotel's legend. Venues with no `place` yet (ITC Lobby, Emerald Forest)
// get no pin until their spot is confirmed.
export const resortMap = {
  src: "/img/resort-map.webp",
  width: 2000,
  height: 826,
  places: {
    1: { no: "1", name: "Reception", x: 94.6, y: 77.5 },
    2: { no: "2", name: "Magical Garden", x: 81.2, y: 83.2 },
    3: { no: "3", name: "Magical Forest", x: 82.8, y: 65.1 },
    4: { no: "4", name: "Udai Pavilion · Mementos Hub", x: 22.4, y: 50.4 },
    5: { no: "5", name: "Pool", x: 19.8, y: 61.5 },
    6: { no: "6", name: "Spa", x: 6.9, y: 64.6 },
    7: { no: "7", name: "Rock Bar Infinity Pool", x: 2.7, y: 52.5 },
    8: { no: "8", name: "Udaipur State Room", x: 5.3, y: 47.8 },
    9: { no: "9", name: "Frangipani Lawn", x: 16.0, y: 46.0 },
    "9A": { no: "9A", name: "Lawn Tennis", x: 48.6, y: 46.0 },
    bridge: { name: "ITC Bridge", x: 85.7, y: 76.1 },
    10: { no: "10", name: "Villa 10", sub: "Presidential Villa", x: 13.9, y: 74.4 },
    11: { no: "11", name: "Villa 11", sub: "Grand Presidential Villa", x: 36.9, y: 64.6 },
    12: { no: "12", name: "Villa 12", sub: "8 keys", x: 39.0, y: 53.7 },
    14: { no: "14", name: "Villa 14", sub: "17 keys", x: 55.6, y: 53.0 },
    15: { no: "15", name: "Villa 15", sub: "6 keys", x: 67.8, y: 49.6 },
    16: { no: "16", name: "Villa 16", sub: "29 keys", x: 70.5, y: 40.1 },
    17: { no: "17", name: "Villa 17", sub: "6 keys", x: 28.8, y: 47.0 },
    18: { no: "18", name: "Villa 18", sub: "8 keys", x: 31.0, y: 31.5 },
    19: { no: "19", name: "Villa 19", sub: "10 keys", x: 36.3, y: 39.3 },
    20: { no: "20", name: "Villa 20", sub: "8 keys", x: 37.4, y: 30.0 },
    21: { no: "21", name: "Villa 21", sub: "12 keys", x: 50.2, y: 39.3 },
    22: { no: "22", name: "Villa 22", sub: "11 keys", x: 44.9, y: 25.1 },
  },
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
