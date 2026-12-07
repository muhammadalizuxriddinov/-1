import FeatureCard from "../components/FeatureCard";
import { FEATURES_DATA } from "../data/clubData";

export default function FeaturesSection({ lang, t }) {
  return (
    <section id="features" className="section">
      <div className="section-header">
        <h2 className="section-title">{t.featuresTitle}</h2>
        <p className="section-subtitle">{t.featuresSubtitle}</p>
      </div>

      <div className="features-grid">
        {FEATURES_DATA.map((item) => {
          const localized = item[lang] || item.ru || item.uz;
          return (
            <FeatureCard
              key={item.id}
              icon={item.icon}
              title={localized?.title || ""}
              description={localized?.description || ""}
            />
          );
        })}
      </div>
    </section>
  );
}
