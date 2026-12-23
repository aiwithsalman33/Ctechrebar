// Shop drawings sent by the client (client-assets/sample), rendered from PDF to /public/drawings.
// Groups follow the order a structure is built in.

export const elements = {
  pilecap: "Pile caps",
  raft: "Rafts",
  column: "Columns",
  wall: "Core walls",
  beam: "Beams",
  slab: "PT slabs",
  bridge: "Bridges",
} as const;
export type ElementId = keyof typeof elements;

export type Drawing = {
  src: string;
  element: ElementId;
  title: string;
  project: string;
  place: string;
  /** Project page on this site, if there is one */
  slug?: string;
  size: [number, number];
};

const A0: [number, number] = [4280, 3028];
const A1: [number, number] = [3028, 2139];

export const drawings: Drawing[] = [
  { src: "seaworld-pile-caps", element: "pilecap", title: "Tropical Ocean pile cap reinforcement", project: "SeaWorld Abu Dhabi", place: "Abu Dhabi", slug: "seaworld-abu-dhabi", size: A0 },
  { src: "b4-tower-raft", element: "raft", title: "Basement 5 raft slab, bottom B1 layer", project: "B4 Residential Tower, Opera District", place: "Downtown Dubai", size: A1 },
  { src: "b4-tower-columns", element: "column", title: "Basement 2 to basement 1 columns, links and sections", project: "B4 Residential Tower, Opera District", place: "Downtown Dubai", size: A1 },
  { src: "b4-tower-walls", element: "wall", title: "Ground floor to level 1 tower walls", project: "B4 Residential Tower, Opera District", place: "Downtown Dubai", size: A1 },
  { src: "sabah-al-salem-core-wall", element: "wall", title: "Central Administration core wall CW-5, levels 4 to 7", project: "Sabah Al-Salem University City", place: "Kuwait", slug: "sabah-al-salem-university-city", size: A0 },
  { src: "seaworld-beams", element: "beam", title: "Blue World level 3 beams, elevations and sections", project: "SeaWorld Abu Dhabi", place: "Abu Dhabi", slug: "seaworld-abu-dhabi", size: A0 },
  { src: "jumeirah-gate-pt-slab", element: "slab", title: "East Tower level 19 slab, bottom B2 layer", project: "Jumeirah Gate Towers", place: "Dubai", slug: "jumeirah-gate-towers", size: A1 },
  { src: "mirdif-hills-pt-slab", element: "slab", title: "North Avenue roof slab, bottom reinforcement", project: "Mirdif Hills", place: "Dubai", size: A1 },
  { src: "dubai-water-canal-pier", element: "bridge", title: "Span 2 pier diaphragm, main and side face reinforcement", project: "Dubai Water Canal", place: "Dubai", size: A1 },
  { src: "al-wakrah-abutment", element: "bridge", title: "IC11 bridge 3, abutment footing reinforcement", project: "Al Wakrah Bypass Road", place: "Qatar", slug: "al-wakrah-bypass-road", size: A1 },
  { src: "al-wakrah-pier", element: "bridge", title: "IC10 bridge 1, pier 3 reinforcement", project: "Al Wakrah Bypass Road", place: "Qatar", slug: "al-wakrah-bypass-road", size: A1 },
  { src: "al-wakrah-deck", element: "bridge", title: "IC11A bridge 1A, top deck slab T1 and T2 layers", project: "Al Wakrah Bypass Road", place: "Qatar", slug: "al-wakrah-bypass-road", size: A1 },
];
