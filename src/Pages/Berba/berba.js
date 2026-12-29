export default function Berba({ berba, parcela, onScreenChange }) {
  return (
    <>
      <ul className="list">
        {berba.map((b) => (
          <SingleList
            key={b.id}
            cijena={b.cijena}
            datum={b.datum}
            kolicina={b.kolicina}
            ukupno={b.ukupno}
            kupac={b.kupac}
            status={!b.status ? "Nije poznat" : b.status}
            parcela={parcela.find((p) => b.parcelaId === p.id).naziv}
          />
        ))}
        <SingleList />
      </ul>
      <div
        className="fab"
        value="Dodaj trosak"
        onClick={() => onScreenChange("Dodaj berbu")}
      >
        +
      </div>
    </>
  );
}

function SingleList({
  cijena,
  datum,
  kolicina,
  ukupno,
  kupac,
  status,
  parcela,
}) {
  return (
    <li className="berba-list">
      <div className="row-top">
        <span className="raw-title">{kupac}</span>
        <span className="dobit raw-amount">{ukupno} €</span>
      </div>
      <div className="row-top">
        <span className="raw-meta">
          {datum} | {parcela} | {kolicina} kg | {cijena} €
        </span>
        <span
          className={`pill raw-status ${status === "Plaćeno" ? "paid-pill" : status === "Neplaćeno" ? "not-paid-pill" : "neutral-pill"}`}
        >
          {status}
        </span>
      </div>
    </li>
  );
}
