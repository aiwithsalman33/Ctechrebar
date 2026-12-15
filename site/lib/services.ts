export type Service = {
  slug: string;
  name: string;
  short: string;
  title: string;
  intro: string;
  body: string[];
  get: [string, string][];
  need: string[];
  related: string[];
  seo: string;
};

export const services: Service[] = [
  {
    slug: "rebar-shop-drawings",
    name: "Rebar shop drawings",
    short: "Placing drawings that show every bar, its mark, its spacing and where it laps.",
    title: "Drawings your steel fixers can build from.",
    intro: "We turn the engineer’s structural drawings into sheets that show every bar: its mark, size, spacing, position and lap.",
    body: [
      "A structural drawing says what the concrete needs. A shop drawing says what the person on site should pick up, and where it goes. Our detailers work between the two, and they ask when the two do not agree.",
      "We draw in the order you build, so each sheet matches a pour. If a detail cannot be fixed on site, we would rather tell you while it is still a line on a screen.",
    ],
    get: [
      ["Plans, elevations and sections", "for foundations, columns, walls, beams, slabs and stairs"],
      ["Bar marks on every bar", "matched one to one with the bending schedule"],
      ["Lap and starter bar positions", "set to suit your pour sequence"],
      ["Large details of crowded joints", "so the fixer can see which layer goes first"],
      ["A list of questions for the engineer", "wherever the structural drawings disagree"],
    ],
    need: ["Approved structural drawings and general notes", "Architectural drawings, if openings and levels are still moving", "Your pour sequence and the dates you need each area", "The design code and detailing standard in your specification"],
    related: ["one-zaabeel", "grande-downtown", "al-wakrah-bypass-road"],
    seo: "Rebar shop drawings for towers, bridges, malls and rail in the UAE and Gulf. Every bar marked, spaced and matched to its bending schedule.",
  },
  {
    slug: "bar-bending-schedules",
    name: "Bar bending schedules",
    short: "Every bar listed with its shape, cutting length, count and weight, ready for the yard.",
    title: "Every bar counted, measured and weighed.",
    intro: "The bending schedule is the order form for your steel. We list each bar with its size, count, shape, cutting length and weight, taken from the same data as the drawing.",
    body: [
      "If the schedule is wrong, the steel is wrong, and nobody finds out until it is lying on site. That is why we do not type schedules by hand from a finished drawing. The two are produced together and checked together.",
      "We group schedules by pour and by delivery, so your yard can cut, bend, tag and send exactly what the site needs next.",
    ],
    get: [
      ["A schedule for every drawing", "with the same bar marks and the same revision"],
      ["Shape, dimensions and cutting length", "for each bar, following the bending standard you specify"],
      ["Weight by bar size", "so you can order stock and check deliveries"],
      ["Weight by pour and by element", "for planning, progress and payment"],
      ["Clear revisions", "showing which bars changed and which did not"],
    ],
    need: ["Structural drawings, or shop drawings you already have", "The bending standard for the project", "Stock lengths and bar sizes your supplier can deliver", "How you want deliveries grouped"],
    related: ["seaworld-abu-dhabi", "dubai-hills-mall", "sabah-al-salem-university-city"],
    seo: "Bar bending schedules (BBS) for contractors in the UAE, Qatar and Kuwait. Shape, cutting length, count and weight for every bar.",
  },
  {
    slug: "steel-optimisation",
    name: "Steel optimisation",
    short: "Fewer laps, fewer offcuts and no bars ordered twice.",
    title: "The cheapest tonne is the one you never order.",
    intro: "Detailing decides how much steel a project uses. We look for laps you do not need, cutting lengths that leave scrap, and bars that appear twice.",
    body: [
      "Reinforcement arrives in fixed stock lengths. If a schedule ignores that, every cut leaves a piece that is too short to use. Planned well, one bar’s offcut becomes another bar.",
      "Sometimes the waste is in the specification itself. When a required lap or arrangement would use far more steel than normal, we tell you early and, where we can, suggest another detail for your engineer to approve.",
    ],
    get: [
      ["Lap positions reviewed", "to remove the ones that add steel and do no work"],
      ["Cutting lengths planned around stock bars", "to keep offcuts small"],
      ["Duplicate bars found", "where beams, walls and slabs overlap"],
      ["Alternative details", "ready for you to submit to the engineer"],
    ],
    need: ["Structural drawings and the lap requirements in your specification", "Stock lengths available from your supplier", "Any schedules you already have, if the job has started"],
    related: ["al-wakrah-bypass-road", "jumeirah-gate-towers", "crescent-hotel"],
    seo: "Reduce rebar wastage with optimised laps, cutting lengths and schedules. Reinforcement optimisation for contractors in the UAE and Gulf.",
  },
  {
    slug: "3d-rebar-modelling",
    name: "3D rebar modelling",
    short: "The crowded joints built in 3D first, so clashes are found on screen and not on site.",
    title: "Build the joint once before you build it.",
    intro: "We model reinforcement in 3D from your design information, so clashes and missing details show up before the steel is cut.",
    body: [
      "Where a column, two beams and a slab meet, every drawing can be right and the joint can still be impossible to fix. In a model you can see it. You can turn it, take the concrete away and count what is left.",
      "We can start from a concept or build on the 2D drawings you already have. The model also helps people who do not read reinforcement drawings every day.",
    ],
    get: [
      ["3D reinforcement models", "of complete structures or only the difficult parts"],
      ["Clash checks", "between bars, and with openings and embedded items"],
      ["Missing information flagged", "before work starts on site"],
      ["Bar quantities", "taken from the model"],
    ],
    need: ["Structural drawings or a design model", "The areas you are most worried about", "The file format your team works in"],
    related: ["museum-of-the-future", "doha-metro-al-sadd", "north-gate-mall"],
    seo: "3D rebar modelling and clash checking for complex reinforced concrete joints. Based in the UAE, working across the Gulf.",
  },
];
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

export const faqs: [string, string][] = [
  ["What do you need to give me a price?", "Structural drawings, even if they are not final, and a rough programme. An approximate tonnage helps if you have one."],
  ["Which design codes do you work to?", "The ones in your project specification. Send the general notes page with your drawings and we will confirm before we quote."],
  ["What happens when the design changes?", "Changes are normal. We resize the team when the programme moves, and we do ordinary modifications free of charge as far as we can. If a change is large, we agree the cost with you first."],
  ["Can you start before all the drawings are approved?", "Yes, if you are comfortable with the risk. Foundations are often ready long before the upper floors, so we can release drawings in the order you build."],
  ["Who sees our drawings?", "The team working on your project. Tell us if you need a confidentiality agreement before you send anything."],
];
