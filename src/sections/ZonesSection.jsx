import ZoneCard from "../components/ZoneCard";
import { ZONES_DATA } from "../data/clubData";

export default function ZonesSection() {
  return (
    <section id="zones" className="section">
      <div className="section-header">
        <h2 className="section-title">O'yin zonalari va tariflar</h2>
        <p className="section-subtitle">
          O'zingizga qulay konfiguratsiya va zonani tanlang
        </p>
      </div>

      <div className="zones-grid">
        {ZONES_DATA.map((zone) => (
          <ZoneCard
            key={zone.id}
            name={zone.name}
            specs={zone.specs}
            price={zone.price}
            badge={zone.badge}
          />
        ))}
      </div>
    </section>
  );
}
