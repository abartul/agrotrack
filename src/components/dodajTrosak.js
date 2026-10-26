import { useState } from "react";

export default function DodajTrosak() {
  const [iznos, setIznos] = useState("");
  const [datum, setDatum] = useState(() =>
    new Date().toLocaleDateString("sv-SE"),
  );
  const [parcela, setParcela] = useState([]);
  const [kategorija, setKategorija] = useState([]);

  const pageTitle = "Dodaj Trošak";

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <main className="app__main">
      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Iznos (€)</span>
          <input
            className="input input--amount"
            placeholder="0,00"
            value={iznos}
            onChange={(e) => setIznos(e.target.value)}
          ></input>
        </label>
        <div className="field-row">
          <label className="field">
            <span className="field__label">Datum</span>
            <input
              className="input"
              type="date"
              value={datum}
              onChange={(e) => setDatum(e.target.value)}
            ></input>
          </label>
          <label className="field">
            <span className="field__label">Parcela</span>
            <select className="input"></select>
          </label>
        </div>
        <label className="field">
          <span className="field__label">kategorija</span>
          <select className="input"></select>
        </label>
        <label className="field">
          <span className="field__label">Bilješka</span>
          <textarea
            className="input"
            placeholder="npr. fungicid, 2 kanistra..."
          ></textarea>
        </label>
        <button className="btn btn--primary" type="submit">
          Spremi
        </button>
      </form>
    </main>
  );
}
