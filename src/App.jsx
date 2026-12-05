import "./App.css";
import ZonesSection from "./sections/ZonesSection";
import FeaturesSection from "./sections/FeaturesSection";

export default function App() {
  return (
    <div>
      <header className="header">
        <div className="header-container">
          <span className="logo">
            CYBER<span>ARENA</span>
          </span>
          <nav className="nav">
            <a href="#zones">Zonalar</a>
            <a href="#features">Afzalliklar</a>
          </nav>
        </div>
      </header>

      <main>
        <ZonesSection />
        <FeaturesSection />
      </main>

      <footer className="footer">© 2026 CyberArena Gaming Club</footer>
    </div>
  );
}
