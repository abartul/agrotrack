export default function Nav({ onScreenChange }) {
  function clickHandler(e) {
    const navItem = e.target.closest(".nav-item");
    if (!navItem) return;

    onScreenChange(navItem.getAttribute("value"));
  }

  return (
    <div className="nav" onClick={(e) => clickHandler(e)}>
      <div className="nav-item" value="Pregled">
        <span className="nav-icon">👀</span>
        <span className="nav-title">Pregled</span>
      </div>

      <div className="nav-item" value="Troskovi">
        <span className="nav-icon">🤯</span>
        <span className="nav-title">Troškovi</span>
      </div>

      <div className="nav-item" value="Berba">
        <span className="nav-icon">🍊</span>
        <span className="nav-title">Berba</span>
      </div>

      <div className="nav-item" value="Parcele">
        <span className="nav-icon">⛰️</span>
        <span className="nav-title">Parcele</span>
      </div>

      <div className="nav-item" value="Obracun">
        <span className="nav-icon">📖</span>
        <span className="nav-title">Obračun</span>
      </div>
    </div>
  );
}
