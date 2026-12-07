export default function ZoneCard({
  name,
  specs,
  priceText,
  badge,
  selectLabel,
  isSelected,
  onSelect,
}) {
  return (
    <article className={`zone-card ${isSelected ? "zone-card-active" : ""}`}>
      <div>
        <div className="zone-card-top">
          <h3 className="zone-title">{name}</h3>
          {badge && <span className="zone-badge">{badge}</span>}
        </div>
        <p className="zone-specs">{specs}</p>
      </div>

      <div className="zone-footer">
        <span className="zone-price">{priceText}</span>
        <button type="button" className="zone-btn" onClick={onSelect}>
          {selectLabel}
        </button>
      </div>
    </article>
  );
}
