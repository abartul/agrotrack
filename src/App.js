import { useState } from "react";
import {
  DUMMY_PARCELE,
  DUMMY_BERBA,
  DUMMY_TROSKOVI,
  DUMMY_KATEGORIJE,
} from "./Data/dummyData";
import DodajParcelu from "./Pages/Parcele/dodajParcelu";
import Parcele from "./Pages/Parcele/parcele";
import DodajTrosak from "./Pages/Troskovi/dodajTrosak";
import Troskovi from "./Pages/Troskovi/troskovi";
import DodajBerbu from "./Pages/Berba/dodajBerbu";
import Berba from "./Pages/Berba/berba";
import Pregled from "./Pages/Pregled/pregled";
import Nav from "./Components/nav";

export default function App() {
  const danasnjiDatum = new Date().toLocaleDateString("sv-SE");
  const [parcela, setParcela] = useState([...DUMMY_PARCELE]);
  const [berba, setBerba] = useState([...DUMMY_BERBA]);
  const [troskovi, setTroskovi] = useState([...DUMMY_TROSKOVI]);
  const [kategorije, setKategorije] = useState(DUMMY_KATEGORIJE);

  const [screen, setScreen] = useState("Pregled");

  function handleAddParcela(novaParcela) {
    setParcela((staraParcela) => [...staraParcela, novaParcela]);
  }

  function handleAddTrosak(noviTrosak) {
    setTroskovi((stariTrosak) => [...stariTrosak, noviTrosak]);
  }

  function handlingAddBerba(novaBerba) {
    setBerba((staraBerba) => [...staraBerba, novaBerba]);
  }

  return (
    <div id="App">
      <header className="app__header">
        <span className="app__brand">agrotrack</span>
        <h1 className="app__title">{screen}</h1>
      </header>
      <main className="app__main">
        {screen === "Pregled" && (
          <Pregled
            troskovi={troskovi}
            berba={berba}
            onScreenChange={setScreen}
          />
        )}

        {screen === "Troskovi" && (
          <Troskovi
            troskovi={troskovi}
            kategorije={kategorije}
            parcela={parcela}
            onScreenChange={setScreen}
          />
        )}

        {screen === "Dodaj trosak" && (
          <DodajTrosak
            kategorije={kategorije}
            parcele={parcela}
            onAddTrosak={handleAddTrosak}
            postojeciTroskovi={troskovi}
            danasnjiDan={danasnjiDatum}
            onScreenChange={setScreen}
          />
        )}

        {screen === "Berba" && (
          <Berba berba={berba} parcela={parcela} onScreenChange={setScreen} />
        )}

        {screen === "Dodaj berbu" && (
          <DodajBerbu
            parcele={parcela}
            danasnjiDan={danasnjiDatum}
            onAddBerba={handlingAddBerba}
            staraBerba={berba}
            onScreenChange={setScreen}
          />
        )}

        {screen === "Parcele" && (
          <Parcele
            parcela={parcela}
            onScreenChange={setScreen}
            troskovi={troskovi}
            berba={berba}
          />
        )}

        {screen === "Dodaj parcelu" && (
          <DodajParcelu
            onAddParcela={handleAddParcela}
            postojeceParcele={parcela}
            onScreenChange={setScreen}
          />
        )}
      </main>
      <footer>
        <Nav onScreenChange={setScreen} />
      </footer>
    </div>
  );
}
