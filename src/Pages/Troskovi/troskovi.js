import { useState } from "react";

export default function Troskovi({
  troskovi,
  kategorije,
  parcela,
  onScreenChange,
}) {
  const danas = new Date();

  const [aktivniFilter, setAktivniFilter] = useState("Sve");
  const [expansis, setExpansis] = useState(troskovi);

  const sortiraniTroskovi = [...expansis].sort((a, b) => {
    const razlikaA = Math.abs(new Date(a.datum) - danas);
    const razlikaB = Math.abs(new Date(b.datum) - danas);

    return razlikaA - razlikaB;
  });

  function handleClick(e) {
    const wrapper = document.querySelector(".filter-wrapper");
    if (e.target === wrapper) return;

    setAktivniFilter(e.target.value);
  }

  function clickHandler(e) {
    onScreenChange(e.target.getAttribute("value"));
  }

  return (
    <>
      <div className="filter-wrapper" onClick={(e) => handleClick(e)}>
        <button
          className={`filter ${aktivniFilter === "Sve" ? "filter-active" : ""}`}
          value="Sve"
        >
          Sve
        </button>
        {kategorije.map((k) => (
          <FilterBTN key={k} value={k} klasa={aktivniFilter} />
        ))}
      </div>

      <section className="troskovi-info__wrapper">
        {aktivniFilter === "Sve"
          ? sortiraniTroskovi.map((t) => (
              <InfoTroskova
                key={t.id}
                kategorija={t.kategorija}
                datum={t.datum}
                iznos={t.iznos}
                opis={t.opis}
                imeParcele={parcela.find((p) => p.id === t.parcelaId)?.naziv}
              />
            ))
          : sortiraniTroskovi
              .filter((f) => f.kategorija === aktivniFilter)
              .map((t) => (
                <InfoTroskova
                  key={t.id}
                  kategorija={t.kategorija}
                  datum={t.datum}
                  iznos={t.iznos}
                  opis={t.opis}
                  imeParcele={parcela.find((p) => p.id === t.parcelaId)?.naziv}
                />
              ))}
      </section>
      <div
        className="fab"
        value="Dodaj trosak"
        onClick={(e) => clickHandler(e)}
      >
        +
      </div>
    </>
  );
}

function FilterBTN({ value, klasa }) {
  return (
    <button
      className={`filter ${klasa === value ? "filter-active" : ""}`}
      value={value}
    >
      {value}
    </button>
  );
}

function InfoTroskova({ kategorija, datum, iznos, opis, imeParcele }) {
  return (
    <>
      {" "}
      <h2 className="group-data">{datum}</h2>
      <ul className="list">
        <li>
          <div className="list-body">
            <span className="list-body__title">{kategorija}</span>
            <span className="list-body__meta">
              {imeParcele} | {opis}
            </span>
          </div>
          <span className="group-data__expense">- {iznos} €</span>
        </li>
      </ul>
    </>
  );
}
