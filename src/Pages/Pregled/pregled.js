export default function Pregled({ troskovi, berba, onScreenChange }) {
  const dobit = berba.reduce((acc, berba) => acc + berba.ukupno, 0);
  const trosak = troskovi.reduce((acc, trosak) => acc + trosak.iznos, 0);
  const potrazivanja = berba
    .filter((b) => b.status === "Neplaćeno")
    .reduce((acc, berba) => acc + berba.ukupno, 0);

  const formatirajBroj = (broj) => {
    return new Intl.NumberFormat("hr-HR", {
      minimumFractionDigits: 1, // ako želite uvijek barem jednu decimalu (npr. 8.413,5)
      maximumFractionDigits: 2, // maksimalno dvije decimale (npr. za cente)
    }).format(broj);
  };

  return (
    <>
      <div className="summary">
        <div className="summary-card">
          <span className="summery-card__label">Prihodi</span>
          <span className="summery-card__amount dobit">
            {formatirajBroj(dobit)} €
          </span>
        </div>
        <div className="summary-card">
          <span className="summery-card__label">Troškovi</span>
          <span className="summery-card__amount trosak">
            {formatirajBroj(trosak)} €
          </span>
        </div>
      </div>

      <div className="summary-card summary-card__income">
        <span className="summery-card__label">Neto</span>
        <span className="summery-card__amount">
          {formatirajBroj(dobit - trosak)} €
        </span>
      </div>

      <div className="summary-card summary-card__warn">
        <span className="summery-card__label">Neplaćeno (potraživanja)</span>
        <span className="summery-card__amount">
          {formatirajBroj(potrazivanja)} €
        </span>
      </div>

      <div className="btn-wrapper">
        <div
          className="btn btn-big btn-trosak"
          onClick={() => onScreenChange("Dodaj trosak")}
        >
          + Trošak
        </div>
        <div
          className="btn btn-big btn-dobit"
          onClick={() => onScreenChange("Dodaj berbu")}
        >
          + Berba
        </div>
      </div>

      <h2 className="section-title">Pregled</h2>

      <ul className="list"></ul>
    </>
  );
}

function SingleList() {
  return (
    <li className="row">
      <div className="row__body">
        <span className="row__title">Berba · Vrt kod kuće</span>
        <span className="row__meta">16.10.2026.</span>
      </div>
      <span className="row__amount row__amount--income">+2.040,00&nbsp;€</span>
    </li>
  );
}
