/** Project facts come from the client's own project list. Text in `kinds` is general engineering background. */
export type KindId = "tower" | "road" | "rail" | "mall" | "airport" | "attraction" | "hospital" | "campus" | "hotel";

export const kinds: Record<KindId, { label: string; plural: string; asks: string; points: string[] }> = {
  tower: {
    label: "Tower",
    plural: "Towers",
    asks: "A tower repeats itself almost, but never exactly. Columns shrink, walls get thinner and bar sizes drop as the load falls away, so each floor has to be checked against the one below before its schedule is released.",
    points: [
      "Raft mats in several layers, with chairs to hold them apart during the pour",
      "Core walls and link beams, where bars from three directions meet in one place",
      "Laps and starter bars set to suit the pour sequence, floor after floor",
    ],
  },
  road: {
    label: "Bridges and roads",
    plural: "Bridges and roads",
    asks: "On a curved deck no two bars are quite the same length. Skewed supports, changing crossfall and long spans mean the geometry has to be solved bar by bar, then grouped again so the bending yard can work efficiently.",
    points: [
      "Pile cages, pile caps and piers that line up with the deck above",
      "Deck bars that change length along the curve",
      "Bearing and anchorage zones, where space between bars is tightest",
    ],
  },
  rail: {
    label: "Rail",
    plural: "Rail and metro",
    asks: "An underground station is built from the outside in. Walls come first, slabs are tied into them later, and the reinforcement for both has to agree months apart.",
    points: [
      "Thick walls and slabs with heavy bars in multiple layers",
      "Connections planned early, so slab bars meet the wall where they should",
      "Close bar spacing to control cracking and keep water out",
    ],
  },
  mall: {
    label: "Mall",
    plural: "Malls",
    asks: "A mall is a very large floor with a lot of holes in it. Atriums, escalators, service shafts and movement joints break up what looks like a regular grid, and every edge needs its own trimming bars.",
    points: [
      "Slab drawings split into zones that match the pour plan",
      "Trimming steel around openings, steps and level changes",
      "Coordination with post-tensioned areas, so tendons and bars do not clash",
    ],
  },
  airport: {
    label: "Airport",
    plural: "Airports",
    asks: "Terminals combine long spans, heavy foundations and services running everywhere. The drawings arrive in packages, and several teams build next to each other at once.",
    points: [
      "Large foundations and ground slabs issued in a set order",
      "Interfaces between concrete, steelwork and service trenches",
      "Revisions tracked by package, so site always has the current sheet",
    ],
  },
  attraction: {
    label: "Landmark",
    plural: "Landmarks and attractions",
    asks: "One-off buildings do not repeat. Curved walls, sloping slabs and unusual supports leave few standard details to fall back on, so most bars are worked out from the geometry itself.",
    points: [
      "Curved and sloping concrete, with bars that change along each wall",
      "Tightly spaced reinforcement wherever concrete has to hold water",
      "Supports for feature structures, where steelwork and rebar share the same space",
    ],
  },
  hospital: {
    label: "Hospital",
    plural: "Hospitals",
    asks: "Hospitals carry more services than almost any other building. Openings move as the design settles, and each move changes the bars around it.",
    points: [
      "Deep basements and service routes below ground",
      "Slab openings for ducts, lifts and equipment",
      "Thick walls in the rooms that need them",
    ],
  },
  campus: {
    label: "University",
    plural: "Universities",
    asks: "A campus is many buildings on one programme. Keeping details, bar marks and drawing numbers consistent across all of them saves the site team from learning a new system at every door.",
    points: [
      "One set of standard details across every building",
      "Large halls and long spans beside ordinary teaching floors",
      "Drawings released building by building, in construction order",
    ],
  },
  hotel: {
    label: "Hotel",
    plural: "Hotels",
    asks: "Hotels put small bedrooms above large public rooms. The columns rarely line up, so transfer beams and thick slabs carry one grid onto the other.",
    points: [
      "Transfer beams with several layers of large bars",
      "Pools, terraces and plant areas that need extra crack control",
      "Repeated room floors, where one good detail is used many times",
    ],
  },
};

export type Project = {
  slug: string;
  name: string;
  place: string;
  country: "UAE" | "Qatar" | "Kuwait";
  kind: KindId;
  tonnes?: number;
  drawings?: string;
  /** Years CTech worked on it, from the client's list */
  years: string;
  /** Width and height of the picture in /public/photos */
  img: [number, number];
  /** Where to keep the picture centred when it is cropped */
  focus?: string;
  alt: string;
  line: string;
  about: string;
  scope: string;
  team: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "one-zaabeel", name: "One Za’abeel", place: "Dubai", country: "UAE", kind: "tower",
    tonnes: 40000, drawings: "2,500", years: "2017–2019", img: [1092, 1060], focus: "50% 42%",
    alt: "One Za’abeel: two glass towers joined by a long horizontal bridge, with the Dubai skyline behind",
    line: "Two towers with a bridge between them that reaches far past its support.",
    about: "One Za’abeel stands at the edge of Zabeel in Dubai: two towers joined high above the ground by a long cantilevered link. What people remember is the link. What makes it possible is the concrete and steel in the towers on either side.",
    scope: "We detailed 40,000 tonnes of reinforcement and issued 2,500 A1 sheets.",
    team: [],
  },
  {
    slug: "al-wakrah-bypass-road", name: "Al Wakrah Bypass Road", place: "Qatar", country: "Qatar", kind: "road",
    tonnes: 80000, drawings: "5,000+", years: "2014–2016", img: [1036, 984],
    alt: "Aerial view of a looping multi-level road interchange on the Al Wakrah Bypass",
    line: "Around 20 bridges, with underpasses and tunnels between them.",
    about: "The bypass carries traffic around Al Wakrah, south of Doha. The route crosses itself and other roads again and again, so a large part of it is structure: around 20 bridges, plus many underpasses and tunnels.",
    scope: "This is the largest job on our list: 80,000 tonnes of reinforcement and more than 5,000 A1 sheets.",
    team: [["Design consultant", "WSP"], ["Main contractor", "Larsen & Toubro"]],
  },
  {
    slug: "seaworld-abu-dhabi", name: "SeaWorld Abu Dhabi", place: "Abu Dhabi", country: "UAE", kind: "attraction",
    tonnes: 40000, drawings: "2,100", years: "2019–2021", img: [2000, 1332], focus: "50% 55%",
    alt: "Night aerial cutaway of SeaWorld Abu Dhabi showing pools and themed areas under one roof",
    line: "Pools, tanks and themed halls under a single roof.",
    about: "SeaWorld Abu Dhabi places whole marine environments indoors, side by side. Under the scenery is a very large concrete building in which much of the structure curves, steps or holds water.",
    scope: "We detailed and scheduled 40,000 tonnes of reinforcement across 2,100 A1 sheets.",
    team: [["Employer", "Miral"], ["Licensor", "SeaWorld Parks & Entertainment"], ["Project manager", "EllisDon"], ["Consultant", "AECOM"]],
  },
  {
    slug: "museum-of-the-future", name: "Museum of the Future", place: "Dubai", country: "UAE", kind: "attraction",
    drawings: "550", years: "2017–2018", img: [1092, 1056], focus: "50% 55%",
    alt: "The ring-shaped Museum of the Future beside Sheikh Zayed Road and the Dubai Metro line",
    line: "A ring with no straight edges, standing on a green mound.",
    about: "The museum on Sheikh Zayed Road is one of the most photographed buildings in Dubai. Its steel ring gets the attention, and it stands on reinforced concrete.",
    scope: "We issued 550 reinforcement drawings.",
    team: [["Contractor", "BAM International"]],
  },
  {
    slug: "dubai-hills-mall", name: "Regional Mall, Dubai Hills", place: "Dubai", country: "UAE", kind: "mall",
    tonnes: 30000, drawings: "1,800", years: "2017–2018", img: [1092, 1011],
    alt: "Evening aerial render of the regional mall at Dubai Hills, lit from within and ringed by roads",
    line: "A regional mall the size of a small town centre.",
    about: "The mall at Dubai Hills covers a complete city block, with roads on every side. Buildings this wide are drawn and poured in zones, and the joints between those zones matter as much as the zones themselves.",
    scope: "We detailed 30,000 tonnes of reinforcement on 1,800 A1 sheets.",
    team: [],
  },
  {
    slug: "grande-downtown", name: "Grande, Downtown", place: "Dubai", country: "UAE", kind: "tower",
    drawings: "3,000", years: "2020", img: [2000, 1775], focus: "40% 40%",
    alt: "Render of the Grande tower in Downtown Dubai with Burj Khalifa to its right",
    line: "A slender residential tower across from Burj Khalifa.",
    about: "Grande is an Emaar residential tower in Downtown Dubai, facing Burj Khalifa. A tower this slim depends on its core and on the foundation that holds it down.",
    scope: "We detailed and scheduled the four basement levels and the full tower above them, on 3,000 A1 sheets.",
    team: [["Client", "Emaar Properties"], ["Consultant", "WSP"]],
  },
  {
    slug: "jumeirah-gate-towers", name: "Jumeirah Gate Towers", place: "Dubai", country: "UAE", kind: "tower",
    tonnes: 15000, years: "2017–2018", img: [1096, 1056], focus: "50% 35%",
    alt: "Jumeirah Gate Towers on the beachfront: twin towers joined at the top to form a frame",
    line: "Twin towers on the beach, joined at the top.",
    about: "The two towers rise from a shared base on the Jumeirah beachfront and meet again at the top, leaving an open frame towards the sea.",
    scope: "We detailed 15,000 tonnes of reinforcement.",
    team: [],
  },
  {
    slug: "sabah-al-salem-university-city", name: "Sabah Al-Salem University City", place: "Kuwait", country: "Kuwait", kind: "campus",
    tonnes: 21000, years: "2016–2018", img: [1100, 1056],
    alt: "Sabah Al-Salem University City at night, its patterned screens lit from inside",
    line: "Kuwait University’s new campus, built as a city of its own.",
    about: "Sabah Al-Salem University City brings the faculties of Kuwait University together on a single campus. Its patterned outer screens sit in front of conventional reinforced concrete buildings.",
    scope: "We detailed 21,000 tonnes of reinforcement.",
    team: [],
  },
  {
    slug: "crescent-hotel", name: "Crescent Hotel", place: "Palm Jumeirah, Dubai", country: "UAE", kind: "hotel",
    tonnes: 8000, years: "2016–2017", img: [1096, 1056], focus: "50% 60%",
    alt: "Render of a sand-coloured resort hotel on the crescent of Palm Jumeirah",
    line: "A resort on the outer crescent of the Palm.",
    about: "The hotel sits on the crescent of Palm Jumeirah, with water on two sides. Salt air and ground water make cover to the reinforcement a point to get right on every sheet.",
    scope: "We detailed 8,000 tonnes of reinforcement.",
    team: [],
  },
  {
    slug: "doha-metro-al-sadd", name: "Doha Metro, Al Sadd", place: "Doha, Qatar", country: "Qatar", kind: "rail",
    years: "2014–2016", img: [1036, 988],
    alt: "Illustration of a Doha Metro train leaving a tunnel",
    line: "An underground station on the Gold Line.",
    about: "Al Sadd is an underground station on the Gold Line of the Doha Metro, part of contract M006.",
    scope: "We detailed reinforcement for the station.",
    team: [["Client", "Qatar Railways Company"], ["Design", "Atkins"], ["Main contractor", "ALYSJ joint venture"]],
  },
  {
    slug: "abu-dhabi-airport-midfield-terminal", name: "Midfield Terminal", place: "Abu Dhabi International Airport", country: "UAE", kind: "airport",
    years: "2013–2014", img: [1104, 1048],
    alt: "Aerial night render of the X-shaped Midfield Terminal at Abu Dhabi International Airport",
    line: "The X-shaped terminal at Abu Dhabi’s main airport.",
    about: "The terminal spreads into four long piers from one central hall, so aircraft can park along almost every edge.",
    scope: "We worked on reinforcement detailing for the terminal building between September 2013 and March 2014.",
    team: [["Main contractor", "TAV, CCC and Arabtec"], ["Consultant", "KPF"], ["Construction manager", "AECOM"]],
  },
  {
    slug: "north-gate-mall", name: "North Gate Mall", place: "Qatar", country: "Qatar", kind: "mall",
    drawings: "2,100", years: "2011–2013", img: [1104, 1048],
    alt: "Aerial render of North Gate Mall in Qatar, with a long white roof and office blocks beside it",
    line: "A mall with offices, over two basements.",
    about: "Phase one of North Gate combines a mall and an office building, with two basements, a ground floor and five storeys above. Part of the structure is post-tensioned, so bars and tendons had to share the same slab.",
    scope: "We issued around 2,100 shop drawings between October 2011 and 2013.",
    team: [["Client", "North Gate Mall"], ["Structural consultant", "GHD"], ["Main contractor", "Haboor Leighton Group"], ["Post-tensioning", "CCL"]],
  },
  {
    slug: "al-mafraq-hospital", name: "Al Mafraq Hospital", place: "Abu Dhabi", country: "UAE", kind: "hospital",
    years: "2011–2012", img: [1104, 1048],
    alt: "Aerial render of Al Mafraq Hospital: four towers standing behind a low central building",
    line: "A 739-bed general hospital for Abu Dhabi.",
    about: "Al Mafraq is a general hospital with 739 beds: two basements, a ground floor and towers of eleven storeys.",
    scope: "We worked on reinforcement detailing from August 2011 to November 2012.",
    team: [["Main contractor", "Al Habtoor Leighton and Murray & Roberts joint venture"]],
  },
  {
    slug: "dubai-international-airport", name: "Dubai International Airport", place: "Dubai", country: "UAE", kind: "airport",
    years: "2008", img: [1934, 1060], focus: "45% 50%",
    alt: "Dubai International Airport under construction: a curved steel roof beside open concrete floors, with workers and a tower crane",
    line: "The expansion that added Terminal 3 and Concourse 2.",
    about: "The expansion added Terminal 3 and Concourse 2, both built for Emirates, and a large cargo terminal. It was planned to take the airport from 22 million passengers a year to close to 60 million.",
    scope: "We provided reinforcement detailing for Laing O’Rourke and Al Naboodah.",
    team: [["Client", "Laing O’Rourke and Al Naboodah"]],
  },
  {
    slug: "the-dubai-mall", name: "The Dubai Mall", place: "Dubai", country: "UAE", kind: "mall",
    years: "2006", img: [696, 792],
    alt: "Render of The Dubai Mall waterfront at dusk with palms and fountains",
    line: "One of the largest shopping centres in the world.",
    about: "When we worked on The Dubai Mall, Burj Khalifa next door was still called Burj Dubai. The scheme was planned at around nine million square feet, including a five million square foot mall.",
    scope: "We provided reinforcement detailing for Dutco Balfour Beatty.",
    team: [["Client", "Dutco Balfour Beatty"]],
  },
];

const lastYear = (p: Project) => Number(p.years.slice(-4));
/** Newest first, so the projects page walks back through the years */
export const lookingBack = [...projects].sort((a, b) => lastYear(b) - lastYear(a));

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const byTonnes = [...projects].filter((p) => p.tonnes).sort((a, b) => b.tonnes! - a.tonnes!);

/** Listed by the client, without a picture we can publish */
export const alsoWorkedOn = [
  { name: "West Kowloon Terminus, Hong Kong", when: "Opened 2018", what: "Station North, contract 810A. Design by AECOM." },
];

export const recent: { src: string; kind?: KindId; img: [number, number]; alt: string }[] = [
  { src: "recent-three-towers", kind: "tower", img: [1100, 1760], alt: "Render of three stepped residential towers with rounded corners" },
  { src: "recent-curved-tower", kind: "tower", img: [2000, 1537], alt: "Render of a curved residential tower with planted terraces" },
  { src: "recent-villas", img: [1808, 1376], alt: "Aerial render of villas set around a lagoon" },
];

/** One-line summary of the size of a job */
export const size = (p: Project) =>
  [p.tonnes && `${p.tonnes.toLocaleString("en-GB")} tonnes`, p.drawings && `${p.drawings} drawings`].filter(Boolean).join(", ");

/** A site photo from the Grande project */
export const raft = { src: "raft-pour", alt: "Workers pouring concrete over a dense mat of foundation reinforcement", size: [2000, 1497] as [number, number] };
