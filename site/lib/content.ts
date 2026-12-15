export const contact = {
  email: "ajith@ctechrebar.com",
  uae: { label: "+971 50 497 1451", href: "tel:+971504971451" },
  whatsapp: { label: "+91 98847 59546", href: "https://wa.me/919884759546" },
  address: "Compass Building, Al Shohada Road, Al Hamra Industrial Zone, Ras Al Khaimah, UAE",
};

export const stats = [
  { value: "234,000", unit: "tonnes of rebar detailed across seven of our projects" },
  { value: "17,000+", unit: "shop drawings issued across seven of our projects" },
  { value: "2006", unit: "the year we started" },
];

export const scenes = [
  {
    city: "The city sees a tower.",
    steel: "We detailed the steel that holds it up.",
    facts: [
      ["One Za’abeel, Dubai", "40,000 tonnes, 2,500 A1 sheets"],
      ["Grande, Downtown Dubai", "3,000 A1 sheets"],
      ["Jumeirah Gate Towers, Dubai", "15,000 tonnes"],
    ],
  },
  {
    city: "Drivers see a road.",
    steel: "We detailed 80,000 tonnes beneath it.",
    facts: [
      ["Al Wakrah Bypass Road, Qatar", "around 20 bridges, 5,000+ A1 sheets"],
      ["Doha Metro, Al Sadd", "Gold Line underground station"],
    ],
  },
  {
    city: "Visitors see a landmark.",
    steel: "We detailed what they never will.",
    facts: [
      ["SeaWorld Abu Dhabi", "40,000 tonnes, 2,100 A1 sheets"],
      ["Regional Mall, Dubai Hills", "30,000 tonnes, 1,800 A1 sheets"],
      ["Museum of the Future, Dubai", "550 drawings"],
    ],
  },
] as const;
