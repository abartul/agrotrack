export const DUMMY_PARCELE = [
  {
    id: 1,
    naziv: "Vrt kod kuće",
    sorta: "Mandarina Okitsu",
    povrsina: 1.2,
    brojStabala: 820,
    vlasnici: [
      { ime: "Antonio", udio: 35 },
      { ime: "Marko", udio: 35 },
      { ime: "Otac", udio: 30 },
    ],
  },
  {
    id: 2,
    naziv: "Glavica",
    sorta: "Mandarina Chahara",
    povrsina: 0.8,
    brojStabala: 540,
    vlasnici: [
      { ime: "Antonio", udio: 50 },
      { ime: "Marko", udio: 50 },
      { ime: "Otac", udio: 0 },
    ],
  },
  {
    id: 3,
    naziv: "Luka",
    sorta: "Mandarina Zorica",
    povrsina: 0.5,
    brojStabala: 310,
    vlasnici: [
      { ime: "Antonio", udio: 34 },
      { ime: "Marko", udio: 33 },
      { ime: "Otac", udio: 33 },
    ],
  },
];

// Dummy podaci za BERBU
export const DUMMY_BERBA = [
  {
    id: 1,
    parcelaId: 1, // Vrt kod kuće
    kupac: "Agrokoop d.o.o.",
    kolicina: 3200, // u kg
    cijena: 0.85, // po kg
    ukupno: 2720.0,
    datum: "2026-10-12",
    status: "Neplaćeno",
  },
  {
    id: 2,
    parcelaId: 1, // Vrt kod kuće
    kupac: "Neretva Fruit",
    kolicina: 2140,
    cijena: 0.87,
    ukupno: 1861.8,
    datum: "2026-10-15",
    status: "Plaćeno",
  },
  {
    id: 3,
    parcelaId: 2, // Glavica
    kupac: "Agrokoop d.o.o.",
    kolicina: 2450,
    cijena: 0.89,
    ukupno: 2180.5,
    datum: "2026-10-18",
  },
  {
    id: 4,
    parcelaId: 3, // Luka
    kupac: "Lokalna otkupna stanica",
    kolicina: 1920,
    cijena: 0.86,
    ukupno: 1651.2,
    datum: "2026-10-22",
  },
];

// Dummy podaci za TROŠKOVE
export const DUMMY_TROSKOVI = [
  {
    id: 1,
    parcelaId: 1, // Vrt kod kuće
    kategorija: "Zaštita", // unutar forme: "Kategorija"
    opis: "Prskanje protiv nametnika (plavi ulij)",
    iznos: 245.5,
    datum: "2026-05-14",
  },
  {
    id: 2,
    parcelaId: 1, // Vrt kod kuće
    kategorija: "Gnojivo",
    opis: "Stajski gnoj i folijarna prihrana",
    iznos: 420.0,
    datum: "2026-06-02",
  },
  {
    id: 3,
    parcelaId: 2, // Glavica
    kategorija: "Gorivo",
    opis: "Košnja i obrada traktorom",
    iznos: 85.9,
    datum: "2026-06-20",
  },
  {
    id: 4,
    parcelaId: 1, // Vrt kod kuće
    kategorija: "Radna snaga",
    opis: "Dnevnice za rezidbu",
    iznos: 650.0,
    datum: "2026-03-10",
  },
  {
    id: 5,
    parcelaId: 3, // Luka
    kategorija: "Navodnjavanje",
    opis: "Popravak sustava kap po kap",
    iznos: 130.0,
    datum: "2026-07-05",
  },
];

// Dummy podaci za KATEGORIJE TROŠKOVA
export const DUMMY_KATEGORIJE = [
  "Zaštita", // Prskanje, plavi ulij, insekticidi...
  "Gnojivo", // Prihrana, stajski gnoj, mineralno gnojivo...
  "Gorivo", // Traktor, trimer, prijevoz...
  "Radna snaga", // Dnevnice za rezidbu, berbu, okopavanje...
  "Mehanizacija", // Popravak traktora, kupnja alata, servisi...
  "Navodnjavanje", // Sustav kap po kap, pumpe, cijevi...
  "Ostalo", // Bilo koji nepredviđeni trošak...
];
