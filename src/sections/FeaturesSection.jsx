import FeatureCard from "../components/FeatureCard";
import { FEATURES_DATA } from "../data/clubData";

export default function FeaturesSection() {
  return (
    <section id="features" className="section">
      <div className="section-header">
        <h2 className="section-title">Nega aynan CyberArena?</h2>
        <p className="section-subtitle">
          Maksimal FPS va qulay muhit uchun barcha sharoitlar
        </p>
      </div>

      <div className="features-grid">
        {FEATURES_DATA.map((item) => (
          <FeatureCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
