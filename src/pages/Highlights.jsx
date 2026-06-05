import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import "./Stories.css";

export default function Highlights() {
  const [items, setItems] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const searchContainerRef = useRef(null);
  const listSectionRef = useRef(null);

  const handleScrollDown = () => {
    listSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    Promise.all([api.getHighlights(), api.getImpactStories()])
      .then(([highlightsData, storiesData]) => {
        setItems(highlightsData);
        setStories(storiesData);
      })
      .catch((err) => console.error("Error loading initiatives:", err))
      .finally(() => {
        setLoading(false);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "instant" });
        }, 0);
      });
  }, []);

  // Handle outside clicks to close the suggestion dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (loading) return <p className="page-loading">Loading…</p>;

  // Static searchable pages & programs
  const staticIndex = [
    {
      id: "prog-womens-day",
      title: "Social Security Linkages (International Women's Day)",
      excerpt: "We act as a bridge between rural communities and social security, ensuring women are aware of and can access government schemes.",
      link: "/highlights/international-womens-day",
      category: "PROGRAMMES"
    },
    {
      id: "prog-consistency",
      title: "Sustainable Livelihoods (Rewarding Consistency)",
      excerpt: "We provide hands-on training in cotton wick production, enabling women to transition from household dependency to breadwinners.",
      link: "/highlights/the-price-of-autonomy",
      category: "PROGRAMMES"
    },
    {
      id: "prog-income",
      title: "Financial Literacy & Autonomy (Income Generation Program)",
      excerpt: "From opening first-time bank accounts to mastering personal budgeting, we ensure women have the tools to manage and grow their earnings.",
      link: "/highlights/collaboration-living-my-promise",
      category: "PROGRAMMES"
    },
    {
      id: "why-we-exist",
      title: "Why we exist",
      excerpt: "In the rural landscapes of Satna and Maihar, many women face a dual challenge: severe financial hardship and restricted mobility.",
      link: "/about",
      category: "ABOUT"
    },
    {
      id: "csr-partner",
      title: "Corporate & CSR",
      excerpt: "Partner with us to scale women-led livelihood programs. Your CSR contributions can provide training kits, raw materials, and infrastructure for our clusters.",
      link: "/get-involved",
      category: "GET INVOLVED"
    },
    {
      id: "volunteer",
      title: "Volunteer",
      excerpt: "Share your skills in financial literacy, marketing, or design. Whether remotely or on-field in Satna, your time can transform lives.",
      link: "/get-involved",
      category: "GET INVOLVED"
    },
    {
      id: "donation",
      title: "Donation",
      excerpt: "Every contribution helps a rural woman earn her first paycheck. Support our mission through one-time or recurring financial contributions.",
      link: "/get-involved",
      category: "GET INVOLVED"
    }
  ];

  // Combine static and loaded dynamic content into a single unified search index
  const searchIndex = [
    ...staticIndex,
    ...items.map((item) => ({
      id: `highlight-${item.id}`,
      title: item.title,
      excerpt: item.excerpt,
      link: `/highlights/${item.slug}`,
      category: "POSTS"
    })),
    ...stories.map((story) => ({
      id: `story-${story.id}`,
      title: story.title,
      excerpt: story.excerpt,
      link: `/impact-stories/${story.slug}`,
      category: "STORIES"
    }))
  ];

  // Filter dynamic grid highlights list in real-time based on search input
  const filteredGridItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter suggestion list dropdown in real-time
  const matchedSuggestions = searchQuery.trim() === ""
    ? []
    : searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Helper function to safely escape regex special characters
  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Helper function to bold matching keywords in search results
  function highlightText(text, query) {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));
    return (
      <>
        {parts.map((part, index) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <strong key={index} className="search-highlight">
              {part}
            </strong>
          ) : (
            part
          )
        )}
      </>
    );
  }

  // Helper function to extract a snippet of text surrounding the matched term with surrounding ellipses
  function getSnippet(text, query, maxLength = 80) {
    if (!query || !text) {
      return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
    }
    const index = text.toLowerCase().indexOf(query.toLowerCase());
    if (index === -1) {
      return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
    }

    const start = Math.max(0, index - Math.floor(maxLength / 2));
    const end = Math.min(text.length, start + maxLength);

    let snippet = text.slice(start, end);
    if (start > 0) {
      snippet = "..." + snippet;
    }
    if (end < text.length) {
      snippet = snippet + "...";
    }
    return snippet;
  }

  return (
    <div className="highlights-page">
      {/* 1. Collage Hero Section */}
      <section className="highlights-hero" aria-label="Our Works Hero Banner">
        <div className="highlights-hero-grid">
          <div className="hero-grid-left" style={{ backgroundImage: "url(/images/wicks-making.jpg)" }} />
          <div className="hero-grid-right">
            <div className="hero-grid-subpanel" style={{ backgroundImage: "url(/images/meera.jpg)" }} />
            <div className="hero-grid-subpanel" style={{ backgroundImage: "url(/images/sunita.jpg)" }} />
            <div className="hero-grid-subpanel" style={{ backgroundImage: "url(/images/asha.jpg)" }} />
            <div className="hero-grid-subpanel" style={{ backgroundImage: "url(/images/four-women.png)" }} />
          </div>
        </div>
        <div className="highlights-hero-overlay" />
        
        <div className="highlights-hero-content">
          <h1>Our Work &amp; Updates</h1>
          
          {/* Functional Search Bar */}
          <div 
            className={`search-container ${isFocused ? "focused" : ""}`} 
            ref={searchContainerRef}
          >
            <div className="search-input-wrapper">
              <svg viewBox="0 0 24 24" className="search-icon" aria-hidden="true">
                <path 
                  d="M10 17a7 7 0 100-14 7 7 0 000 14zm8-3l4 4" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  fill="none" 
                  strokeLinecap="round" 
                />
              </svg>
              <input
                type="text"
                placeholder="Search Initiatives..."
                className="search-input"
                value={searchQuery}
                onFocus={() => setIsFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsFocused(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setIsFocused(false);
                  }
                }}
              />
              {searchQuery && (
                <button 
                  type="button" 
                  className="search-clear-btn" 
                  onClick={() => {
                    setSearchQuery("");
                    setIsFocused(true);
                  }}
                  aria-label="Clear search input"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>

            {/* Smart Suggestions Floating Card */}
            {isFocused && searchQuery.trim() !== "" && (
              <div className="search-dropdown-overlay">
                {matchedSuggestions.length === 0 ? (
                  <div className="search-no-suggestions">
                    No initiatives found matching "{searchQuery}"
                  </div>
                ) : (
                  [...new Set(matchedSuggestions.map((item) => item.category))].map((cat) => (
                    <div key={cat} className="search-category-group">
                      <div className="search-dropdown-header">{cat}</div>
                      <div className="search-suggestions-list">
                        {matchedSuggestions
                          .filter((item) => item.category === cat)
                          .map((item) => (
                            <Link
                              key={item.id}
                              to={item.link}
                              className="search-suggestion-item"
                              onClick={() => {
                                setSearchQuery("");
                                setIsFocused(false);
                                window.scrollTo(0, 0);
                              }}
                            >
                              <div className="suggestion-item-title">
                                {highlightText(item.title, searchQuery)}
                              </div>
                              <div className="suggestion-item-excerpt">
                                {highlightText(getSnippet(item.excerpt, searchQuery), searchQuery)}
                              </div>
                            </Link>
                          ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Bouncing down scroll chevron */}
          <button 
            type="button"
            className="scroll-down-btn"
            onClick={handleScrollDown}
            aria-label="Scroll down to updates"
          >
            <svg viewBox="0 0 24 24" className="scroll-down-arrow" aria-hidden="true">
              <path 
                d="M6 9l6 6 6-6" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* 2. Highlights List Section */}
      <section 
        className="stories-list-section container" 
        ref={listSectionRef}
      >
        <header className="grid-header">
          <h2>Field Reflections</h2>
          <p>Updates and reflections from our work in the field.</p>
        </header>

        {filteredGridItems.length === 0 ? (
          <div className="no-results">
            <p>No initiatives found matching "{searchQuery}".</p>
          </div>
        ) : (
          <div className="highlights-list">
            {filteredGridItems.map((item) => (
              <article key={item.id} className="highlight-row">
                <div className="highlight-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="highlight-content">
                  <h2>{item.title}</h2>
                  <p>{item.excerpt}</p>
                  <Link to={`/highlights/${item.slug}`} className="read-more">
                    READ FULL STORY
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
