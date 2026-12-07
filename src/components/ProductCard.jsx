export default function ProductCard({
  icon,
  name,
  info,
  badge,
  priceFormatted,
  inCart,
  addLabel,
  inCartLabel,
  onAdd,
}) {
  return (
    <article className="product-card">
      <div>
        <div className="product-top">
          <span className="product-icon">{icon}</span>
          {badge && <span className="zone-badge">{badge}</span>}
        </div>
        <h3 className="product-title">{name}</h3>
        <p className="product-info">{info}</p>
      </div>

      <div className="product-footer">
        <span className="product-price">{priceFormatted}</span>
        <button
          type="button"
          className={`product-btn ${inCart ? "product-btn-added" : ""}`}
          onClick={onAdd}
        >
          {inCart ? `${inCartLabel} (${inCart})` : addLabel}
        </button>
      </div>
    </article>
  );
}
