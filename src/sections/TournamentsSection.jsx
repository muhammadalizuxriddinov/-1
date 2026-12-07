import { useState } from "react";
import { TOURNAMENTS_DATA } from "../data/clubData";

export default function TournamentsSection({ lang, t }) {
  const [joinedIds, setJoinedIds] = useState([]);

  function toggleJoin(id) {
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <section id="tournaments" className="section">
      <div className="section-header">
        <h2 className="section-title">{t.tournamentsTitle}</h2>
        <p className="section-subtitle">{t.tournamentsSubtitle}</p>
      </div>

      <div className="zones-grid">
        {TOURNAMENTS_DATA.map((tour) => {
          const localized = tour[lang];
          const isJoined = joinedIds.includes(tour.id);

          return (
            <article
              key={tour.id}
              className={`zone-card ${isJoined ? "zone-card-active" : ""}`}
            >
              <div>
                <div className="zone-card-top">
                  <h3 className="zone-title">{localized.game}</h3>
                  <span className="zone-badge">🏆 {tour.prize}</span>
                </div>
                <p className="tournament-format">{localized.format}</p>
                <p className="zone-specs">{localized.desc}</p>
              </div>

              <div className="zone-footer">
                <span className="zone-price">{tour.prize}</span>
                <button
                  type="button"
                  className="zone-btn"
                  onClick={() => toggleJoin(tour.id)}
                >
                  {isJoined ? t.joinedTournamentBtn : t.joinTournamentBtn}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
