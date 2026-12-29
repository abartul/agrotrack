import { useState } from "react";

export default function DodajParcelu({
  onAddParcela,
  postojeceParcele,
  onScreenChange,
}) {
  const [countOwner, setCountOwner] = useState(1);
  const [imeParcele, setImeParcele] = useState("");
  const [imeProizvoda, setImeProizvoda] = useState("");
  const [povrsina, setPovrsinu] = useState("");
  const [stabla, setStable] = useState("");
  const [vlasnik, setVlasnik] = useState("");
  const [udio, setUdio] = useState("");
  const [info, setInfo] = useState(true);

  function handleReset() {
    setImeParcele("");
    setImeProizvoda("");
    setPovrsinu("");
    setStable("");
    setVlasnik("");
    setUdio("");
  }

  function handleAddOwner(e) {
    e.preventDefault();
    console.log("klik");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!imeParcele || !vlasnik) return;

    const sljedeciID =
      postojeceParcele.length > 0
        ? Math.max(...postojeceParcele.map((p) => Number(p.id))) + 1
        : 1;
    const PARCELA = {
      id: sljedeciID,
      naziv: imeParcele,
      sorta: imeProizvoda,
      povrsina: Number(povrsina),
      brojStabala: Number(stabla),
      vlasnici: [{ ime: vlasnik, udio: udio }],
    };

    onAddParcela(PARCELA);
    handleReset();
  }
  return (
    <>
      <div className="field-row subtitle-wrapper">
        <span className="nazad-btn" onClick={(e) => onScreenChange("Parcele")}>
          ←
        </span>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="label-name">Naziv parcele</span>
          <input
            className="input"
            type="text"
            value={imeParcele}
            onChange={(e) => setImeParcele(e.target.value)}
          ></input>
        </label>

        <label className="field">
          <span className="label-name">Proizvod (Sorta)</span>
          <input
            className="input"
            type="text"
            value={imeProizvoda}
            onChange={(e) => setImeProizvoda(e.target.value)}
          ></input>
        </label>

        <div className="field-row">
          <label className="field">
            <span className="label-name">Površina (ha)</span>
            <input
              className="input"
              type="number"
              value={povrsina}
              onChange={(e) => setPovrsinu(e.target.value)}
            ></input>
          </label>

          <label className="field">
            <span className="label-name">Broj stabala</span>
            <input
              className="input"
              type="number"
              value={stabla}
              onChange={(e) => setStable(e.target.value)}
            ></input>
          </label>
        </div>

        <h2 className="section-title">Vlasnički udjeli</h2>

        <Owners
          ownerNumber={countOwner}
          vlasnik={vlasnik}
          onChangeVlasnik={setVlasnik}
          udio={udio}
          onChangeUdio={setUdio}
        />
        <button className="btn save-owner" onClick={handleAddOwner}>
          + Dodaj vlasnika
        </button>
        <p> ---------ovdje ide progress bar-----------</p>
        <button type="submit" className="btn">
          Spremi parcelu
        </button>
      </form>
    </>
  );
}

function Owners({ ownerNumber, vlasnik, onChangeVlasnik, udio, onChangeUdio }) {
  return (
    <div className="owners-row">
      <label className="field">
        <span className="label-name">Vlasnik {ownerNumber}</span>
        <input
          className="input"
          value={vlasnik}
          onChange={(e) => onChangeVlasnik(e.target.value)}
        ></input>
      </label>

      <label className="field">
        <span className="label-name">Udio (%)</span>
        <input
          className="input"
          type="number"
          min={0}
          max={100}
          step={1}
          value={udio}
          onChange={(e) => onChangeUdio(e.target.value)}
        ></input>
      </label>

      <span className=" delete-owner">
        <svg
          xmlns="http://w3.org"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </span>
    </div>
  );
}
