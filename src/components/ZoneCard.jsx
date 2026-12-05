export default function ZoneCard({ name, specs, price, badge }) {
  return (
    <article className="zone-card">
      <div>
        <div className="zone-card-top">
          <h3 className="zone-title">{name}</h3>
          {badge && <span className="zone-badge">{badge}</span>}
        </div>
        <p className="zone-specs">{specs}</p>
      </div>

      <div className="zone-footer">
        <span className="zone-price">{price}</span>
      </div>
    </article>
  );
}
