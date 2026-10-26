// src/data/dummyData.js
// Samo "sirovi" podaci, ono što korisnik upisuje.
// Zbrojevi, neto, neplaćeno i podjela se NE spremaju, računaju se iz ovoga.

export const category = [
  { id: "zastita", label: "Zaštita bilja" },
  { id: "gnojivo", label: "Gnojivo i prihrana" },
  { id: "radnici", label: "Radnici" },
  { id: "gorivo", label: "Gorivo" },
  { id: "voda", label: "Voda i struja" },
  { id: "mehanizacija", label: "Mehanizacija" },
  { id: "ambalaza", label: "Ambalaža" },
  { id: "zakup", label: "Zakup i pristojbe" },
  { id: "ostalo", label: "Ostalo" },
];

// share = postotak, zbroj udjela po parceli mora biti 100
export const land = [
  {
    id: "vrt",
    name: "Vrt kod kuće",
    crop: "Mandarina",
    variety: "Okitsu",
    areaHa: 1.2,
    trees: 820,
    owners: [
      { name: "Antonio", share: 35 },
      { name: "Marko", share: 35 },
      { name: "Otac", share: 30 },
    ],
  },
  {
    id: "glavica",
    name: "Glavica",
    crop: "Mandarina",
    variety: "Chahara",
    areaHa: 0.8,
    trees: 540,
    owners: [
      { name: "Antonio", share: 50 },
      { name: "Marko", share: 50 },
      { name: "Otac", share: 0 },
    ],
  },
  {
    id: "luka",
    name: "Luka",
    crop: "Mandarina",
    variety: "Zorica",
    areaHa: 0.5,
    trees: 310,
    owners: [
      { name: "Antonio", share: 34 },
      { name: "Marko", share: 33 },
      { name: "Otac", share: 33 },
    ],
  },
];

// category = id kategorije, parcelId = id parcele
// hasReceipt: za sada samo true/false (prave fotografije ne idu u localStorage)
export const expensis = [
  {
    id: "e1",
    date: "2026-10-15",
    amount: 184.6,
    category: "zastita",
    parcelId: "vrt",
    note: "Fungicid",
    hasReceipt: true,
  },
  {
    id: "e2",
    date: "2026-10-15",
    amount: 62,
    category: "gorivo",
    parcelId: "glavica",
    note: "",
    hasReceipt: false,
  },
  {
    id: "e3",
    date: "2026-10-12",
    amount: 450,
    category: "radnici",
    parcelId: "vrt",
    note: "Berači, 3 dana",
    hasReceipt: false,
  },
  {
    id: "e4",
    date: "2026-10-10",
    amount: 312.4,
    category: "gnojivo",
    parcelId: "luka",
    note: "",
    hasReceipt: true,
  },
  {
    id: "e5",
    date: "2026-10-08",
    amount: 48.9,
    category: "voda",
    parcelId: "glavica",
    note: "",
    hasReceipt: false,
  },
  {
    id: "e6",
    date: "2026-10-05",
    amount: 1250,
    category: "mehanizacija",
    parcelId: "vrt",
    note: "Servis traktora",
    hasReceipt: true,
  },
  {
    id: "e7",
    date: "2026-10-05",
    amount: 75,
    category: "ostalo",
    parcelId: "luka",
    note: "Gajbe",
    hasReceipt: false,
  },
  {
    id: "e8",
    date: "2026-10-01",
    amount: 220,
    category: "zastita",
    parcelId: "glavica",
    note: "",
    hasReceipt: true,
  },
];

// ukupno = kg * pricePerKg (ne sprema se), paid = true/false
export const harvest = [
  {
    id: "b1",
    date: "2026-10-16",
    parcelId: "vrt",
    kg: 2400,
    pricePerKg: 0.85,
    buyer: "Agrokoop Opuzen",
    paid: false,
  },
  {
    id: "b2",
    date: "2026-10-14",
    parcelId: "glavica",
    kg: 1800,
    pricePerKg: 0.8,
    buyer: "Agrokoop Opuzen",
    paid: true,
  },
  {
    id: "b3",
    date: "2026-10-11",
    parcelId: "luka",
    kg: 1200,
    pricePerKg: 0.9,
    buyer: "OPG Market Ploče",
    paid: true,
  },
  {
    id: "b4",
    date: "2026-10-09",
    parcelId: "vrt",
    kg: 3100,
    pricePerKg: 0.82,
    buyer: "Neretva Fruit",
    paid: true,
  },
  {
    id: "b5",
    date: "2026-10-06",
    parcelId: "glavica",
    kg: 950,
    pricePerKg: 0.78,
    buyer: "Neretva Fruit",
    paid: false,
  },
  {
    id: "b6",
    date: "2026-10-03",
    parcelId: "luka",
    kg: 600,
    pricePerKg: 0.95,
    buyer: "Tržnica Metković",
    paid: true,
  },
];
