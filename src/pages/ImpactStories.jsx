import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import "./Stories.css";

const categories = ["All", "Livelihood", "Financial Literacy", "Social Security", "Leadership"];

export default function ImpactStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    api
      .getImpactStories()
      .then(setStories)
      .finally(() => {
        setLoading(false);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "instant" });
        }, 0);
      });
  }, []);

  if (loading) return <p className="page-loading">Loading…</p>;

  // Real-time local filtering of loaded stories
  const filteredStories = activeCategory === "All"
    ? stories
    : stories.filter((story) => story.category === activeCategory);

  return (
    <div className="impact-stories-page">
      {/* Premium Illustrated Hero Section */}
      <section 
        className="stories-hero" 
        style={{ backgroundImage: "url(/images/impact-stories-hero.png)" }}
        aria-label="Impact Stories Hero Banner"
      >
        <div className="stories-hero-overlay" />
        <div className="stories-hero-content container">
          <span className="stories-hero-badge">IMPACT STORIES</span>
          <h1>
            The Power of "मेरी पहली कमाई" 
            <span className="english-translation">(My First Earning)</span>
          </h1>
          <p className="stories-hero-subtitle">
            In the heart of Satna, Madhya Pradesh, we're witnessing a quiet revolution. Women who once earned less than ₹20,000 annually are now becoming financially independent entrepreneurs&mdash;all from the comfort of their homes.
          </p>
        </div>
      </section>

      {/* Stories List Section (Vertical Rows) */}
      <section className="stories-list-section container">
        <header className="grid-header">
          <h2>Inspiring Journeys</h2>
          <p>Real journeys of women building independent lives through our programs.</p>
        </header>

        {/* Editorial Preface: The Phool Kumari Story */}
        <article className="stories-preface-card">
          <div className="preface-image-wrapper">
            <img 
              src="/images/phoolkumari.jpg" 
              alt="Phool Kumari character from Laapataa Ladies reflecting the spirit of rural women" 
              className="preface-image"
              loading="lazy"
            />
          </div>
          <div className="preface-content">
            <span className="preface-tag">THE INSPIRATION</span>
            <p className="preface-lead-text">
              Remember <strong>Phool Kumari</strong> from <em>Laapataa Ladies</em>? The young woman who didn't start with big aspirations, but discovered the quiet, radical power of earning for herself.
            </p>
            <p>
              There is a "Phool" in many women around us&mdash;women in the villages of Satna and Maihar who simply want the freedom to make their own choices. At Umang Harmony, we believe that freedom begins with a single moment: <strong>"मेरी पहली कमाई"</strong> (My First Earning).
            </p>
            <p>
              That transformative moment when a rural woman holds her first self-generated income changes everything. It isn't just money; it is dignity, a voice in household decisions, and the first step toward true independence.
            </p>
          </div>
        </article>

        {/* Real-time Category Filtering Pills */}
        <div className="filter-pills-container">
          {categories.map((cat) => {
            const count = cat === "All" 
              ? stories.length 
              : stories.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                <span className="pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="stories-list">
          {filteredStories.map((story) => (
            <article key={story.id} className="story-row">
              <div className="story-row-image">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="story-row-content">
                <div className="story-row-meta">
                  <span className="story-row-number">0{story.number}</span>
                  <span className="story-row-meta-divider">|</span>
                  <span className="story-row-category">{story.category}</span>
                </div>
                <h2>{story.title}</h2>
                <p>{story.excerpt}</p>
                {story.quote && (
                  <blockquote className="story-quote">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                )}
                <Link to={`/impact-stories/${story.slug}`} className="read-more">
                  READ FULL STORY
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
