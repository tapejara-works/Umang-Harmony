import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import "./Stories.css";

export default function ImpactStories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getImpactStories()
      .then(setStories)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="page-loading">Loading…</p>;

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

        <div className="stories-list">
          {stories.map((story) => (
            <article key={story.id} className="story-row">
              <div className="story-row-image">
                <img src={story.image} alt={story.title} />
              </div>
              <div className="story-row-content">
                <h2>{story.number}. {story.title}</h2>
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
