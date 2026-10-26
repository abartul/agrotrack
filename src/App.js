import { useState } from "react";
import { category, land, expensis, harvest } from "./data/dummyData";

import DodajTrosak from "./components/dodajTrosak";
import DodajParcelu from "./components/dodajParcelu";

export default function App() {
  const [parcela, setParcela] = useState([]);
  const [page, setPage] = useState("Dodaj Trošak");

  console.log(parcela);

  return (
    <div id="App">
      <header className="app__header">
        <span className="app__brand">agrotrack</span>
        <h1 className="app__title">{page}</h1>
      </header>
      <main>
        <DodajParcelu onAddParcela={setParcela} />
      </main>
      <nav></nav>
    </div>
  );
}
