import { useEffect, useState } from "react";
import "./App.css";
import { UI_TEXT } from "./data/clubData";
import ZonesSection from "./sections/ZonesSection";
import ShopSection from "./sections/ShopSection";
import TournamentsSection from "./sections/TournamentsSection";
import FeaturesSection from "./sections/FeaturesSection";
import BookingSection from "./sections/BookingSection";
import RegisterModal from "./components/RegisterModal";

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("cyberarena_theme") || "dark",
  );
  const [lang, setLang] = useState(
    () => localStorage.getItem("cyberarena_lang") || "uz",
  );
  const [selectedZoneId, setSelectedZoneId] = useState(1);
  const [cart, setCart] = useState({});
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("cyberarena_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [regBanner, setRegBanner] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cyberarena_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("cyberarena_lang", lang);
  }, [lang]);

  const t = UI_TEXT[lang];

  function handleSelectZone(id) {
    setSelectedZoneId(id);
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleAddToCart(productId) {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  }

  function handleRemoveFromCart(productId) {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) - 1;
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQty;
      }
      return updated;
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function handleRegisterSuccess(newUser) {
    setUser(newUser);
    localStorage.setItem("cyberarena_user", JSON.stringify(newUser));
    setRegBanner(t.regSuccessMessage(newUser.username, newUser.email));
  }

  function handleLogout() {
    setUser(null);
    setRegBanner("");
    localStorage.removeItem("cyberarena_user");
  }

  return (
    <div className="page">
      <header className="header">
        <div className="header-container">
          <span className="logo">
            CYBER<span>ARENA</span>
          </span>

          <nav className="nav">
            <a href="#zones">{t.navZones}</a>
            <a href="#shop">{t.navShop}</a>
            <a href="#tournaments">{t.navTournaments}</a>
            <a href="#features">{t.navFeatures}</a>
            <a href="#booking">{t.navBooking}</a>
          </nav>

          <div className="controls">
            <div
              className="lang-switch"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                className={`lang-btn ${lang === "uz" ? "active" : ""}`}
                onClick={() => setLang("uz")}
              >
                UZ
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "ru" ? "active" : ""}`}
                onClick={() => setLang("ru")}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              className="theme-btn"
              onClick={() =>
                setTheme((prev) => (prev === "dark" ? "light" : "dark"))
              }
            >
              {theme === "dark"
                ? `☀️ ${t.darkModeLabel}`
                : `🌙 ${t.lightModeLabel}`}
            </button>

            {user ? (
              <div className="user-chip">
                <span>👤 {user.username}</span>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={handleLogout}
                >
                  {t.logoutBtn}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="reg-btn"
                onClick={() => setIsRegisterOpen(true)}
              >
                {t.registerBtn}
              </button>
            )}
          </div>
        </div>
      </header>

      <main>
        {regBanner && (
          <div className="section top-alert-wrap">
            <div className="booking-success">✅ {regBanner}</div>
          </div>
        )}

        <ZonesSection
          lang={lang}
          t={t}
          selectedZoneId={selectedZoneId}
          onSelectZone={handleSelectZone}
        />

        <ShopSection
          lang={lang}
          t={t}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />

        <TournamentsSection lang={lang} t={t} />

        <FeaturesSection lang={lang} t={t} />

        <BookingSection
          lang={lang}
          t={t}
          selectedZoneId={selectedZoneId}
          onChangeZone={setSelectedZoneId}
        />
      </main>

      <RegisterModal
        isOpen={isRegisterOpen}
        t={t}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegisterSuccess}
      />

      <footer className="footer">{t.footer}</footer>
    </div>
  );
}
