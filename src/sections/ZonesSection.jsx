import { useState } from "react";
import ZoneCard from "../components/ZoneCard";
import { ZONES_DATA } from "../data/clubData";

const FILTER_KEYS = ["All", "PC", "Console"];

export default function ZonesSection({
  lang,
  t,
  selectedZoneId,
  onSelectZone,
}) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredZones =
    activeFilter === "All"
      ? ZONES_DATA
      : ZONES_DATA.filter((zone) => zone.category === activeFilter);

  return (
    <section id="zones" className="section">
      <div className="section-header-row">
        <div>
          <h2 className="section-title">{t.zonesTitle}</h2>
          <p className="section-subtitle">{t.zonesSubtitle}</p>
        </div>

        <div className="filter-group">
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`filter-btn ${activeFilter === key ? "filter-btn-active" : ""}`}
              onClick={() => setActiveFilter(key)}
            >
              {t.filters[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="zones-grid">
        {filteredZones.map((zone) => {
          const localized = zone[lang];
          const formattedPrice = `${zone.pricePerHour.toLocaleString("ru-RU")} ${t.perHourSuffix}`;
          const isSelected = selectedZoneId === zone.id;

          return (
            <ZoneCard
              key={zone.id}
              name={localized.name}
              specs={localized.specs}
              badge={localized.badge}
              priceText={formattedPrice}
              selectLabel={isSelected ? t.selectedBtn : t.selectBtn}
              isSelected={isSelected}
              onSelect={() => onSelectZone(zone.id)}
            />
          );
        })}
      </div>
    </section>
  );
}
