// Single source of truth for Avani & Dr. Nikunj wedding invitation

export type VenueId = "golden-residency" | "rangoli-farm" | "anmol-farm";

export interface WeddingEvent {
  id: string;
  pageLabel: string;
  title: string;
  dateStr: string;
  cardImage: string;
  venueName: string;
  venueId: VenueId;
  mapLink: string;
}

export interface VenueInfo {
  id: VenueId;
  shortName: string;
  name: string;
  address: string;
  eventsHosted: string;
  mapLink: string;
  embedUrl: string;
}

export const GOLDEN_RESIDENCY_MAP =
  "https://www.google.com/maps/search/?api=1&query=19+Golden+Residency,+Behind+JBR+Arcade,+Near+Suryanarayan+Bunglow,+Science+City+Road,+Sola,+Ahmedabad+380060";
export const RANGOLI_FARM_MAP =
  "https://maps.app.goo.gl/K8kU3dCEq8tAQft58?g_st=iw";
export const ANMOL_FARM_MAP =
  "https://maps.app.goo.gl/t4Zb7C3KEaBEDJhZ7?g_st=iw";

export const GOLDEN_RESIDENCY_EMBED =
  "https://www.google.com/maps?q=19+Golden+Residency+Behind+JBR+Arcade+Science+City+Road+Sola+Ahmedabad+380060&z=15&output=embed";
export const RANGOLI_FARM_EMBED =
  "https://www.google.com/maps?q=Rangoli+Farm+%26+Krishna+Farm,+Rangoli+Farm,+near+RKC+Infrastructure,+Kathwada,+Ahmedabad,+Gujarat+382430&z=15&output=embed";
export const ANMOL_FARM_EMBED =
  "https://www.google.com/maps?q=ANMOL+FARM+%26+PARTY+PLOT,+Indian+Petrol+pump,+S.p+ring+road,+Nr+ognaj+toll+plaza,+Ognaj,+Ahmedabad,+Gujarat+380060&z=15&output=embed";

export const COUPLE_DATA = {
  bride: "Avani",
  groom: "Dr. Nikunj",
  displayNames: "Avani & Dr. Nikunj",
  monogram: "A & N",
  shloka: "॥ Shree Swaminarayan Namah ॥",
  inviteLine:
    "With immense joy, we invite you to the Wedding Celebration of our beloved Daughter",
  weddingDateDisplay: "26th January 2027",
  weddingDateFull: "Tuesday, 26 January 2027",
  celebrationDates: "24 – 26 January 2027",
  // Hast Melap: 26 Jan 2027 at 7:30 PM IST
  countdownTarget: "2027-01-26T19:30:00+05:30",
  brideParents: {
    mother: "Geetaben",
    father: "Bhagavanajibhai Patel",
    line: "Geetaben & Bhagavanajibhai Patel",
  },
  groomParents: {
    mother: "Meenaben",
    father: "Laxmanbhai Patel",
    line: "Meenaben & Laxmanbhai Patel",
  },
  invitees: [
    "Bhagavanajibhai Jagjivanbhai Patel",
    "Geetaben Bhagavanajibhai Patel",
  ],
} as const;

export const VENUES_DATA: VenueInfo[] = [
  {
    id: "golden-residency",
    shortName: "Golden Residency",
    name: "19 Golden Residency",
    address:
      "B/H JBR Arcade, Nr. Suryanarayan Bunglow, Science City Road, Sola, Ahmedabad-380060",
    eventsHosted: "Mehendi Ceremony & Auspicious Occasion",
    mapLink: GOLDEN_RESIDENCY_MAP,
    embedUrl: GOLDEN_RESIDENCY_EMBED,
  },
  {
    id: "rangoli-farm",
    shortName: "Rangoli Farm",
    name: "Rangoli Farm",
    address:
      "Behind Maruti Suzuki showroom, near Rudra farm, Ring road to Kathwada, Kathwada, Ahmedabad, Gujarat 382430",
    eventsHosted: "Sangeet Night",
    mapLink: RANGOLI_FARM_MAP,
    embedUrl: RANGOLI_FARM_EMBED,
  },
  {
    id: "anmol-farm",
    shortName: "Anmol Farm",
    name: "Anmol Farm & Party Plot",
    address:
      "Ognaj cross road, Near Shantam Farm, S.P. Ring road, Ognaj, Ahmedabad-380060",
    eventsHosted: "Barat Welcome & Wedding Ceremony",
    mapLink: ANMOL_FARM_MAP,
    embedUrl: ANMOL_FARM_EMBED,
  },
];

export const WEDDING_FESTIVITIES: WeddingEvent[] = [
  {
    id: "mehendi-ceremony",
    pageLabel: "Day 01",
    title: "Mehendi Ceremony",
    dateStr: "Sunday, 24 January 2027 · 4:00 PM Onwards",
    cardImage: "/cards/avani/card_mehendi_v4.jpg",
    venueName: "19 Golden Residency",
    venueId: "golden-residency",
    mapLink: GOLDEN_RESIDENCY_MAP,
  },
  {
    id: "auspicious-occasion",
    pageLabel: "Day 02",
    title: "Auspicious Occasion",
    dateStr: "Monday, 25 January 2027 · Ganesh Sthapana 9:15 AM · Mandap Muhurat 9:45 AM · Lunch 11:00 AM",
    cardImage: "/cards/avani/card_auspicious_v4.jpg",
    venueName: "19 Golden Residency",
    venueId: "golden-residency",
    mapLink: GOLDEN_RESIDENCY_MAP,
  },
  {
    id: "sangeet-night",
    pageLabel: "Day 02 · Evening",
    title: "Sangeet Night",
    dateStr: "Monday, 25 January 2027 · 7:00 PM Onwards",
    cardImage: "/cards/avani/card_sangeet_v4.jpg",
    venueName: "Rangoli Farm",
    venueId: "rangoli-farm",
    mapLink: RANGOLI_FARM_MAP,
  },
  {
    id: "barat-welcome",
    pageLabel: "Day 03",
    title: "Barat Welcome",
    dateStr: "Tuesday, 26 January 2027 · 5:00 PM Onwards",
    cardImage: "/cards/avani/card_baraat_v4.jpg",
    venueName: "Anmol Farm & Party Plot",
    venueId: "anmol-farm",
    mapLink: ANMOL_FARM_MAP,
  },
  {
    id: "wedding-ceremony",
    pageLabel: "Day 03 · Evening",
    title: "Wedding Ceremony",
    dateStr: "Tuesday, 26 January 2027 · Hast Melap 7:30 PM · Dinner 7:00 PM",
    cardImage: "/cards/avani/card_wedding_v4.jpg",
    venueName: "Anmol Farm & Party Plot",
    venueId: "anmol-farm",
    mapLink: ANMOL_FARM_MAP,
  },
];
