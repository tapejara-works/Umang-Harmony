import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import CountUp from "../components/CountUp";
import "./Home.css";

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getHome()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-loading">Loading…</p>;
  if (!data) return <p className="page-loading">Unable to load page.</p>;

  const { hero, stats } = data;

  return (
    <div className="home">
      <div className="home-top-fold">
        <section
          className="hero"
          style={{ "--hero-bg": `url(${hero.image})` }}
          aria-label="Hero Introduction"
        >
          <div className="hero-overlay" />
          <div className="hero-content container">
            <span className="hero-badge">{hero.badge}</span>
            <h1>{hero.title}</h1>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <div className="hero-actions">
              <Link to="/get-involved" className="btn-primary">
                Support Our Work
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        <section className="stats-bar" aria-label="Key Livelihood Statistics">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-inner">
                    <span className="stat-value">
                      <CountUp id={stat.label} value={stat.value} />
                    </span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="presence-section" aria-label="Who We Are">
        <div className="container presence-grid">
          <div className="presence-content">
            <span className="section-badge">WHO WE ARE</span>
            <h2>A Livelihood-Focused Organisation</h2>
            <p className="presence-description">
              Umang Harmony Welfare Society is a livelihood-focused organisation established in August 2024 in Satna, Madhya Pradesh, registered under the Madhya Pradesh Societies Registration Act, 1973.
            </p>
            <Link to="/about" className="btn-read-more">
              Read more
            </Link>
          </div>
          
          <div className="presence-map-wrapper">
            <div className="map-frame">
              <img 
                src="/india-map.jpg" 
                alt="Map of India highlighting Madhya Pradesh with a location marker in Satna" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Programmes Section */}
      <section className="programmes-section" aria-label="Our Flagship Programmes">
        <div className="container">
          <header className="programmes-header">
            <h2>Our Flagship Programmes</h2>
          </header>
          
          <div className="programmes-grid">
            <article className="programme-card">
              <div className="programme-card-image-wrap">
                <img src="/images/wicks-making.jpg" alt="Sustainable Livelihoods" />
              </div>
              <div className="programme-card-body">
                <h3>Sustainable Livelihoods</h3>
                <p>We provide hands-on training in cotton wick production, enabling women to transition from household dependency to becoming active breadwinners.</p>
                <Link to="/highlights/the-price-of-autonomy" className="read-case-story">
                  Read Case Story &rarr;
                </Link>
              </div>
            </article>

            <article className="programme-card">
              <div className="programme-card-image-wrap">
                <img src="/images/calendars.jpg" alt="Financial Literacy & Autonomy" />
              </div>
              <div className="programme-card-body">
                <h3>Financial Literacy & Autonomy</h3>
                <p>From opening first-time bank accounts to mastering personal budgeting, we ensure women have the tools to manage and grow their earnings.</p>
                <Link to="/highlights/collaboration-living-my-promise" className="read-case-story">
                  Read Case Story &rarr;
                </Link>
              </div>
            </article>

            <article className="programme-card">
              <div className="programme-card-image-wrap">
                <img src="/images/womens-day.png" alt="Social Security Linkages" />
              </div>
              <div className="programme-card-body">
                <h3>Social Security Linkages</h3>
                <p>We act as a bridge between rural communities and social security, ensuring women are aware of and can access the government schemes they are entitled to.</p>
                <Link to="/highlights/international-womens-day" className="read-case-story">
                  Read Case Story &rarr;
                </Link>
              </div>
            </article>
          </div>

          <div className="programmes-action">
            <Link to="/highlights" className="btn-updates-outline">
              View All Updates
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Impact Story Section */}
      <section className="featured-story-section" aria-label="Featured Impact Story">
        <div className="container featured-story-grid">
          <div className="featured-story-content">
            <span className="section-badge">IMPACT STORY</span>
            <h2>A step towards independence</h2>
            
            <p>
              When Meena from Nadan village in Satna first joined, she had never earned an income of her own. Like many women around her, financial decisions were not hers to make.
            </p>
            <p>
              Through Umang Harmony's intervention, she learned cotton wick-making and was introduced to basic financial practices. What began as a small step has now become a steady source of income.
            </p>
            <p>
              Today, Meena&mdash;along with over 1,000 other women&mdash;contributes to her household and participates in financial decisions with confidence, reflecting a shift that goes beyond income to dignity and independence.
            </p>

            <Link to="/impact-stories" className="btn-discover-stories">
              discover more stories
            </Link>
          </div>
          
          <div className="featured-story-visual">
            <img 
              src="/images/impact-story-silhouette.png" 
              alt="Artistic silhouette profile of Meena filled with photos of rural women working" 
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}


