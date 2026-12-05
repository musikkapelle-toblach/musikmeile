/**
 * The six Stations of the Musikmeile: the language-independent facts of each Station.
 * Texts live in the translation files: `s<nr>_header` is the keyword (Bambusa lettering),
 * `station<nr>.*` holds title, place, the three short facts and the "Raten Sie mal" quiz.
 */
export interface Station {
  nr: number;
  /** Position of the Stele, for the walking route. */
  lat: number;
  lng: number;
  /** Photo of the opener and of the Station card on the home page. */
  image: string;
  /** CSS background-position of the photo when it is cropped; centred if omitted. */
  imagePosition?: string;
  /** Centre of the Station's numbered square on the brochure map, in % of the image. */
  map: { x: number; y: number };
}

export const STATIONS: readonly Station[] = [
  {
    nr: 1,
    lat: 46.7348535,
    lng: 12.222375,
    image: 'assets/images/stage1/titelfoto.jpg',
    imagePosition: 'center 80%',
    map: { x: 49.9, y: 32.3 },
  },
  {
    nr: 2,
    lat: 46.734703,
    lng: 12.217904,
    image: 'assets/images/stage2/titelfoto.jpg',
    map: { x: 13.4, y: 34.7 },
  },
  {
    nr: 3,
    lat: 46.7356064,
    lng: 12.2228392,
    image: 'assets/images/stage3/titelfoto.jpg',
    map: { x: 44.6, y: 28.2 },
  },
  {
    nr: 4,
    lat: 46.7352774,
    lng: 12.2243213,
    image: 'assets/images/stage4/titelfoto.jpg',
    map: { x: 64.5, y: 27.8 },
  },
  {
    nr: 5,
    lat: 46.7285359,
    lng: 12.2237059,
    image: 'assets/images/stage5/titelfoto.jpg',
    map: { x: 62.6, y: 67.3 },
  },
  {
    nr: 6,
    lat: 46.7239792,
    lng: 12.225362,
    image: 'assets/images/stage6/titelfoto.jpg',
    map: { x: 68.3, y: 89.6 },
  },
];

/** Translation keys of a Station's texts. */
export function stationKeys(nr: number) {
  const k = `station${nr}`;
  return {
    keyword: `s${nr}_header`,
    title: `${k}.title`,
    place: `${k}.place`,
    facts: [`${k}.fact1`, `${k}.fact2`, `${k}.fact3`],
    question: `${k}.question`,
    answer: `${k}.answer`,
    reveal: `${k}.reveal`,
  };
}

/** Two-digit Station number, as printed in the design ("Kapitel 03 von 06"): 3 → "03". */
export function paddedNr(nr: number): string {
  return String(nr).padStart(2, '0');
}

/** Key years of the band for the chronicle slider on the home page; the text is `chronicle.<year>`. */
export const KEY_YEARS: readonly { year: string; station: number }[] = [
  { year: '1821', station: 2 },
  { year: '1838', station: 2 },
  { year: '1886', station: 5 },
  { year: '1914', station: 2 },
  { year: '1948', station: 5 },
  { year: '1950', station: 4 },
  { year: '1955', station: 4 },
  { year: '1966', station: 1 },
  { year: '1985', station: 3 },
  { year: '1997', station: 6 },
  { year: '2007', station: 4 },
  { year: '2014', station: 6 },
  { year: '2020', station: 4 },
  { year: '2021', station: 1 },
];

/** Google Maps walking directions from the first to the last Stele, past all the others. */
export function walkingRouteUrl(): string {
  const p = STATIONS.map((s) => `${s.lat},${s.lng}`);
  return (
    'https://www.google.com/maps/dir/?api=1&travelmode=walking' +
    `&origin=${p[0]}&destination=${p[p.length - 1]}&waypoints=${p.slice(1, -1).join('|')}`
  );
}
