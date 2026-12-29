import { useState } from "react";

export default function DodajBerbu({
  parcele,
  danasnjiDan,
  onAddBerba,
  staraBerba,
  onScreenChange,
}) {
  const statusiPlacanja = ["Neplaćeno", "Plaćeno"];

  const [kolicina, setKolicina] = useState("");
  const [cijena, setCijena] = useState("");
  const [datum, setDatum] = useState(danasnjiDan);
  const [parcela, setParcela] = useState("");
  const [kupac, setKupac] = useState("");
  const [status, setStatus] = useState("");

  function handleReset() {}
  function handleSubmit(e) {
    e.preventDefault();

    if (!kolicina || !cijena || status) return;
    const sljedeciID =
      staraBerba.length > 0
        ? Math.max(...staraBerba.map((p) => Number(p.id))) + 1
        : 1;

    const odabranaParcela = parcele.find((p) => p.naziv === parcela);

    const BERBA = {
      id: sljedeciID,
      parcelaId: odabranaParcela?.id,
      kupac: kupac,
      kolicina: Number(kolicina),
      cijena: Number(cijena),
      ukupno: Number(kolicina * cijena),
      datum: datum,
      status: status,
    };

    onAddBerba(BERBA);
  }

  return (
    <>
      <div className="field-row subtitle-wrapper">
        <span className="nazad-btn" onClick={(e) => onScreenChange("Berba")}>
          ←
        </span>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field-row">
          <label className="field">
            <span className="label-name">Količina (kg)</span>
            <input
              className="input"
              type="number"
              placeholder="0"
              value={kolicina}
              onChange={(e) => setKolicina(e.target.value)}
            ></input>
          </label>

          <label className="field">
            <span className="label-name">Cijena (€/kg)</span>
            <input
              className="input"
              placeholder="0,00"
              type="number"
              value={cijena}
              onChange={(e) => setCijena(e.target.value)}
            ></input>
          </label>
        </div>
        <label className="field">
          <span className="label-name">Iznos</span>
          <input
            className="input input-amount berba-total"
            value={`${!kolicina && !cijena ? "0,00" : kolicina * cijena} €`}
          ></input>
        </label>

        <div className="field-row">
          <label className="field">
            <span className="label-name">Datum</span>
            <input
              className="input"
              type="date"
              value={datum}
              onChange={(e) => setDatum(e.target.value)}
            ></input>
          </label>

          <label className="field">
            <span className="label-name">Parcela</span>
            <select
              className="input"
              value={parcela}
              onChange={(e) => setParcela(e.target.value)}
            >
              {parcele.map((p) => (
                <SingleOption key={p.id} parcelaID={p.id} naziv={p.naziv} />
              ))}
            </select>
          </label>
        </div>

        <label className="field">
          <span className="label-name">Kupac</span>
          <input
            className="input"
            type="text"
            placeholder="npr.. Setovia Voće"
            value={kupac}
            onChange={(e) => setKupac(e.target.value)}
          ></input>
        </label>

        <label className="field">
          <span className="label-name">Status</span>
          <select
            className="input "
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {statusiPlacanja.map((s) => (
              <SingleOption naziv={s} />
            ))}
          </select>
        </label>

        <button type="submit" className="btn">
          Spremi
        </button>
      </form>
    </>
  );
}

function SingleOption({ naziv, parcelaID }) {
  return (
    <option id={!parcelaID ? "" : parcelaID} value={naziv}>
      {naziv}
    </option>
  );
}
