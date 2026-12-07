import { useState } from "react";
import { ZONES_DATA } from "../data/clubData";

export default function BookingSection({
  lang,
  t,
  selectedZoneId,
  onChangeZone,
}) {
  const [hours, setHours] = useState(2);
  const [playerName, setPlayerName] = useState("");
  const [bookedData, setBookedData] = useState(null);

  const currentZone =
    ZONES_DATA.find((zone) => zone.id === selectedZoneId) || ZONES_DATA[0];

  const totalNumeric = currentZone.pricePerHour * hours;
  const totalFormatted = totalNumeric.toLocaleString("ru-RU");

  function handleSubmit(e) {
    e.preventDefault();
    if (!playerName.trim()) return;

    setBookedData({
      name: playerName.trim(),
      zoneId: currentZone.id,
      hours,
      totalFormatted,
    });
    setPlayerName("");
  }

  const bookedZoneObj = bookedData
    ? ZONES_DATA.find((z) => z.id === bookedData.zoneId) || currentZone
    : null;

  return (
    <section id="booking" className="section">
      <div className="booking-box">
        <div className="section-header">
          <h2 className="section-title">{t.bookingTitle}</h2>
          <p className="section-subtitle">{t.bookingSubtitle}</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="zone-select">{t.zoneLabel}</label>
            <select
              id="zone-select"
              value={currentZone.id}
              onChange={(e) => onChangeZone(Number(e.target.value))}
            >
              {ZONES_DATA.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone[lang].name} ({zone.pricePerHour.toLocaleString("ru-RU")}{" "}
                  {t.perHourSuffix})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="hours-range">
              {t.hoursLabel}: {hours} {t.hoursUnit}
            </label>
            <input
              id="hours-range"
              type="range"
              min="1"
              max="12"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label htmlFor="player-name">{t.nameLabel}</label>
            <input
              id="player-name"
              type="text"
              placeholder={t.namePlaceholder}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              required
            />
          </div>

          <div className="booking-summary">
            <div>
              <span className="summary-label">{t.totalLabel}</span>
              <strong className="summary-price">
                {totalFormatted} {t.currency}
              </strong>
            </div>
            <button type="submit" className="submit-btn">
              {t.bookBtn}
            </button>
          </div>
        </form>

        {bookedData && bookedZoneObj && (
          <div className="booking-success">
            ✅{" "}
            {t.bookedMessage(
              bookedData.name,
              bookedZoneObj[lang].name,
              bookedData.hours,
              bookedData.totalFormatted,
            )}
          </div>
        )}
      </div>
    </section>
  );
}
