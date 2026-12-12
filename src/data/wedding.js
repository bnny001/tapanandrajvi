// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Events, dates & venues come from the invitation (public/TapanRajvi.pdf).
//  Anything marked DUMMY (meals, menus, contacts, map pins, hashtag) is a
//  placeholder until the client sends finals.
//  Times are India Standard Time (+05:30).
// ─────────────────────────────────────────────────────────────

// The address printed in the room QR codes. Double-check spelling before printing!
export const siteUrl = "https://tapanandrajvi.vercel.app";

export const couple = {
  bride: "Rajvi",
  groom: "Tapan",
  initials: "TR",
  hashtag: "#TapanWedsRajvi", // DUMMY: confirm with the client
  families: "Bhatu & Chavda Family",
  motif: "/img/motif.webp", // gold paisley on maroon, from the invitation
  location: "ITC Mementos, Udaipur",
  dateLine: "26 · 27 · 28 January 2027",
  welcome: "We wish you a pleasant & memorable stay",
};

// DUMMY numbers: replace with real ones.
export const contacts = [
  { label: "Wedding Planner", sub: "RSVP & any help", phone: "+91 98765 43210", icon: "heart" },
  { label: "Hospitality Desk", sub: "Rooms, travel, cabs", phone: "+91 98765 43211", icon: "luggage" },
  { label: "Help Desk", sub: "Dial from your room phone", phone: "9", short: true, icon: "phone" },
  { label: "Reception · ITC Mementos", sub: "Dial from your room phone", phone: "0", short: true, icon: "home" },
];

// DUMMY map links: every venue points at the hotel until exact pins arrive.
export const HOTEL_MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("ITC Mementos, Udaipur")}`;

export const venues = {
  newLawn: { name: "New Lawn", area: "Phase 2 · ITC Mementos", icon: "palm", map: HOTEL_MAP },
  magicalGarden: { name: "Magical Garden", area: "ITC Mementos", icon: "flower", map: HOTEL_MAP },
  frangipani: { name: "Frangipani Lawn", area: "ITC Mementos", icon: "lotus", map: HOTEL_MAP },
  magicalForest: { name: "Magical Forest", area: "ITC Mementos", icon: "trees", map: HOTEL_MAP },
  dining: { name: "All-Day Dining", area: "ITC Mementos", icon: "menu", map: HOTEL_MAP }, // DUMMY venue for meals
};

// Each day: art = arch banner cropped from that day's invitation page,
// tone = that page's colour (olive / turmeric / maroon), toneInk = title colour on it.
// Each event: t = start (local IST "HH:MM"), onwards = shows "onwards" after the time,
// tone = optional colour for the event's icon tile; poster = the banner art for a main ceremony.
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
      { t: "13:00", title: "Lunch", venue: "dining", icon: "lunch", meal: "lunch" }, // DUMMY
      { t: "17:00", title: "Hi-Tea", venue: "dining", icon: "tea", meal: "hitea" }, // DUMMY
      { t: "19:00", onwards: true, title: "Mehendi ki Shaam", note: "Followed by dinner", venue: "newLawn", icon: "flower", poster: "/img/poster-mehendi.webp", tone: "var(--color-olive)", meal: "dinner" },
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
      { t: "07:30", title: "Breakfast", venue: "dining", icon: "breakfast", meal: "breakfast" }, // DUMMY
      { t: "09:00", onwards: true, title: "Mandap Muhrat & Haldi", venue: "magicalGarden", icon: "diya", poster: "/img/poster-haldi.webp", tone: "var(--color-turmeric)" },
      { t: "13:00", title: "Lunch", venue: "dining", icon: "lunch", meal: "lunch" }, // DUMMY
      { t: "17:00", title: "Hi-Tea", venue: "dining", icon: "tea", meal: "hitea" }, // DUMMY
      { t: "19:00", onwards: true, title: "Garba Utsav", note: "Followed by dinner", venue: "frangipani", icon: "sparkle", poster: "/img/poster-sangeet.webp", tone: "var(--color-teal)", meal: "dinner" },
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
    art: "/img/day-vivah.webp",
    tone: "var(--color-primary)",
    toneInk: "var(--color-gold-soft)",
    events: [
      { t: "07:30", title: "Breakfast", venue: "dining", icon: "breakfast", meal: "breakfast" }, // DUMMY
      { t: "12:30", title: "Lunch", venue: "dining", icon: "lunch", meal: "lunch" }, // DUMMY
      { t: "15:00", title: "Baraat Procession", note: "Shubh Vivah", venue: "magicalForest", icon: "procession", tone: "var(--color-primary)" },
      { t: "16:30", title: "Varmala", note: "Shubh Vivah", venue: "magicalForest", icon: "garland", tone: "var(--color-primary)" },
      { t: "17:30", title: "Baraat Swagat", note: "Shubh Vivah", venue: "magicalForest", icon: "door", tone: "var(--color-primary)" },
      { t: "18:30", title: "Hast Milap", note: "Shubh Vivah", venue: "magicalForest", icon: "fire", tone: "var(--color-primary)" },
      { t: "20:00", title: "Dinner", venue: "magicalForest", icon: "dinner", meal: "dinner" }, // DUMMY
    ],
  },
];

// DUMMY menus: placeholders until the client sends the real ones.
// tags: "jain" = Jain option available, "live" = live counter
export const menus = {
  d1: [
    {
      meal: "Lunch", time: "13:00 – 15:00", venue: "dining",
      sections: [
        { name: "Gujarati Thali", items: ["Undhiyu", "Sev tameta nu shaak", "Dal, bhaat & rotli", "Khaman & khandvi"] },
        { name: "Dessert", items: ["Shrikhand", "Mohanthal"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Hi-Tea", time: "17:00 onwards", venue: "dining",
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
      meal: "Breakfast", time: "07:30 – 10:30", venue: "dining",
      sections: [
        { name: "Indian", items: ["Poha with sev & pomegranate", "Methi thepla & chunda", "Aloo paratha with white butter"] },
        { name: "Continental", items: ["Pancakes & waffles", "Croissants", "Cut fruits & yogurt"] },
        { name: "Beverages", items: ["Masala chai", "Filter coffee", "Fresh juices"] },
      ],
      tags: ["jain", "live"],
    },
    {
      meal: "Lunch", time: "13:00 – 15:00", venue: "dining",
      sections: [
        { name: "Kathiyawadi", items: ["Sev tameta", "Ringan no olo", "Bajra rotla with gud & ghee", "Kadhi khichdi"] },
        { name: "Dessert", items: ["Basundi", "Malpua"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Hi-Tea", time: "17:00 onwards", venue: "dining",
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
      meal: "Breakfast", time: "07:30 – 10:00", venue: "dining",
      sections: [
        { name: "Indian", items: ["Puri bhaji", "Idli & chutneys", "Upma & sheera"] },
        { name: "Continental", items: ["French toast", "Granola bar", "Fresh fruit platter"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Lunch", time: "12:30 – 14:30", venue: "dining",
      sections: [
        { name: "Marwari Feast", items: ["Panchmel dal", "Papad mangodi ki sabzi", "Missi roti", "Jeera rice"] },
        { name: "Dessert", items: ["Moong dal halwa", "Rasgulla"] },
      ],
      tags: ["jain"],
    },
    {
      meal: "Dinner · Shubh Vivah", time: "20:00 onwards", venue: "magicalForest",
      sections: [
        { name: "Royal Indian", items: ["Shahi paneer", "Dal Bukhara", "Subz dum biryani", "Assorted tandoori breads"] },
        { name: "Global", items: ["Mezze platter", "Risotto (live)", "Asian stir-fry"] },
        { name: "Dessert", items: ["Kesar jalebi (live)", "Wedding cake", "Paan station"] },
      ],
      tags: ["jain", "live"],
    },
  ],
};

export const mealLabels = { jain: "Jain option", live: "Live counter" };
