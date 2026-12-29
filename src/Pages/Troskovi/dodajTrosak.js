import { useState } from "react";

export default function DodajTrosak({
  kategorije,
  parcele,
  onAddTrosak,
  postojeciTroskovi,
  danasnjiDan,
  onScreenChange,
}) {
  const [iznos, setIznos] = useState("");
  const [datum, setDatum] = useState(danasnjiDan);
  const [odabranaParcela, setOdabranaParcela] = useState({ id: "", naziv: "" });
  const [odabranaKategorija, setOdabranaKategorija] = useState("");
  const [biljeske, setBiljeske] = useState("");

  console.log(...postojeciTroskovi);

  function handleReset() {
    setIznos("");
    setDatum(danasnjiDan);
    setOdabranaParcela({
      id: "",
      naziv: "",
    });
    setOdabranaKategorija("");
    setBiljeske("");
  }
  function handleSubmit(e) {
    e.preventDefault();

    if (!iznos || !odabranaParcela.id || !odabranaKategorija) return;
    const sljedeciID =
      postojeciTroskovi.length > 0 ? postojeciTroskovi.length + 1 : 0;

    const TROSAK = {
      id: sljedeciID,
      parcelaId: odabranaParcela.id,
      imeParcele: odabranaParcela.naziv,
      kategorija: odabranaKategorija,
      opis: biljeske,
      datum: datum,
    };

    onAddTrosak(TROSAK);
    handleReset();
  }
  return (
    <>
      <div className="field-row subtitle-wrapper">
        <span className="nazad-btn" onClick={(e) => onScreenChange("Troskovi")}>
          ←
        </span>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="label-name">Iznos</span>
          <input
            className="input input-amount"
            type="number"
            placeholder="0,00"
            value={iznos}
            onChange={(e) => setIznos(e.target.value)}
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
              value={odabranaParcela.id}
              onChange={(e) => {
                const trenutacniId = e.target.value;
                if (trenutacniId === "") {
                  setOdabranaParcela({ id: "", naziv: "" });
                  return;
                }

                const pronadenaParcela = parcele.find(
                  (p) => Number(p.id) === Number(trenutacniId),
                );

                setOdabranaParcela({
                  id: pronadenaParcela.id,
                  naziv: pronadenaParcela.naziv,
                });
              }}
            >
              {parcele.map((p) => (
                <SingleCategory key={p.id} value={p.id} text={p.naziv} />
              ))}
            </select>
          </label>
        </div>

        <label className="field">
          <span className="label-name">Kategorija</span>
          <select
            className="input"
            value={odabranaKategorija}
            onChange={(e) => setOdabranaKategorija(e.target.value)}
          >
            {kategorije.map((k) => (
              <SingleCategory key={k.toLowerCase()} value={k} text={k} />
            ))}
          </select>
        </label>

        <label className="field">
          <span className="label-name">Bilješka</span>
          <textarea
            className="input input-amount"
            placeholder="npr. fungicid, 2kanistera"
            value={biljeske}
            onChange={(e) => setBiljeske(e.target.value)}
          ></textarea>
        </label>

        <button type="submit" className="btn">
          Spremi
        </button>
      </form>
    </>
  );
}

function SingleCategory({ value, text }) {
  return <option value={value}>{text}</option>;
}
