export default function Parcele({ parcela, troskovi, berba, onScreenChange }) {
  console.log(troskovi);

  return (
    <>
      {parcela.map((p) => (
        <SingleParcela
          stabla={p.brojStabala}
          key={p.id}
          ime={p.naziv}
          povrsina={p.povrsina}
          sorta={p.sorta}
        />
      ))}

      <div
        className="fab"
        value="Dodaj trosak"
        onClick={() => onScreenChange("Dodaj parcelu")}
      >
        +
      </div>
    </>
  );
}

function SingleParcela({ stabla, ime, povrsina, sorta }) {
  return (
    <section className="parcel-card">
      <div className="parcel-card__head">
        <div>
          <h2 className="parcel-card__name">{ime}</h2>
          <p className="parcel-card__meta">
            {sorta} · {povrsina} ha · {stabla} stabala
          </p>
        </div>
      </div>
      <div className="parcel-card__stats">
        <div className="parcel-stats__info">
          <p className="stats-title">Prihodi</p>
          <p className="stats-number dobit">4.581,00 €</p>
        </div>

        <div className="parcel-stats__info">
          <p className="stats-title">Troškovi</p>
          <p className="stats-number trosak">4.581,00 €</p>
        </div>

        <div className="parcel-stats__info">
          <p className="stats-title">Neto</p>
          <p className="stats-number neto">4.581,00 €</p>
        </div>
      </div>
    </section>
  );
}
