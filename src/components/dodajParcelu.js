import { useState } from "react";

export default function DodajParcelu({ onAddParcela }) {
  const [nazivParcele, setNazivParcele] = useState("");
  const [nasad, setNasad] = useState("");
  const [povrsina, setPovrsina] = useState("");
  const [stabla, setStabla] = useState("");
  const [vlasnik, setVlasnik] = useState("");
  const [udio, setUdio] = useState("");

  function handleReset() {
    setNazivParcele("");
    setNasad("");
    setPovrsina("");
    setStabla("");
    setVlasnik("");
    setUdio("");
  }
  function handleSubmit(e) {
    e.preventDefault();

    if (!nazivParcele || !stabla || !vlasnik) return;

    const parcela = {
      id: nazivParcele.toLowerCase(),
      imeParcele: nazivParcele,
      nasad: nasad,
      povrsina: povrsina,
      stabla: stabla,
      vlasnici: [
        {
          vlasnik: vlasnik,
          udio: udio,
        },
      ],
    };

    onAddParcela(parcela);

    handleReset();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field__label">Naziv parcele</span>
        <input
          className="input"
          value={nazivParcele}
          onChange={(e) => setNazivParcele(e.target.value)}
        ></input>
      </label>
      <label className="field">
        <span className="field__label">Nasad</span>
        <input
          className="input"
          value={nasad}
          onChange={(e) => setNasad(e.target.value)}
        ></input>
      </label>
      <div className="field-row">
        <label className="field">
          <span className="field__label">Površina (ha)</span>
          <input
            className="input"
            type="number"
            value={povrsina}
            onChange={(e) => setPovrsina(e.target.value)}
          ></input>
        </label>
        <label className="field">
          <span className="field__label">Broj stabala</span>
          <input
            className="input"
            type="number"
            value={stabla}
            onChange={(e) => setStabla(e.target.value)}
          ></input>
        </label>
      </div>
      <h2 className="section-title">Vlasnički udjeli</h2>
      <Vlasnik
        vlasnik={vlasnik}
        onChangeVlasnik={setVlasnik}
        udio={udio}
        onChangeUdio={setUdio}
      />
      <button className=" btn btn--add">+ Dodaj vlasnika</button>
      <div className="split-bar">ovdje ide split bar</div>
      <button className="btn btn--primary" type="submit">
        Spremi
      </button>
    </form>
  );
}

function Vlasnik({ vlasnik, onChangeVlasnik, udio, onChangeUdio }) {
  return (
    <div className="owner-row">
      <label className="field">
        <span className="field__label">Vlasnik</span>
        <input
          className="input"
          placeholder="Ime..."
          value={vlasnik}
          onChange={(e) => onChangeVlasnik(e.target.value)}
        ></input>
      </label>
      <label className="field">
        <span className="field__label">Udio (%)</span>
        <input
          className="input"
          min={0}
          max={100}
          step={1}
          type="number"
          value={udio}
          onChange={(e) => onChangeUdio(e.target.value)}
        ></input>
      </label>
      <div className="delete-owner input">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-trash2 lucide-trash-2"
          aria-hidden="true"
          data-tsd-source="/src/components/parcel-form.tsx:20:720"
        >
          <path d="M10 11v6"></path>
          <path d="M14 11v6"></path>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
          <path d="M3 6h18"></path>
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </div>
    </div>
  );
}
