import { useEffect, useState } from "react";
import "./Leadership.css";

export default function Leadership() {
  const [activePhilosophy, setActivePhilosophy] = useState({
    jitendra: false,
    tanya: false,
  });

  const togglePhilosophy = (leader) => {
    setActivePhilosophy((prev) => ({
      ...prev,
      [leader]: !prev[leader],
    }));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="leadership-page">
      {/* 1. Hero Section */}
      <section 
        className="leadership-hero" 
        style={{ backgroundImage: "url(/images/wicks-making.jpg)" }}
        aria-label="Leadership Hero Banner"
      >
        <div className="leadership-hero-overlay" />
        <div className="leadership-hero-content">
          <span className="leadership-hero-badge">OUR LEADERS</span>
          <h1>MEET THE VISIONARIES</h1>
        </div>
      </section>

      {/* 2. Leadership Section */}
      <section className="leadership-section container">
        <header className="leadership-header">
          <span className="section-badge">LEADERSHIP</span>
          <h2>Our Leadership</h2>
          <p className="leadership-subtitle">The vision and passion behind Umang Harmony Welfare Society</p>
        </header>

        <div className="leaders-list">
          {/* Leader 1 */}
          <div className="leader-card">
            <div className="leader-image-wrapper">
              <div className="leader-image-frame">
                <img src="/images/jitendra.png" alt="Jitendra Kumar Jain" className="leader-image" />
              </div>
            </div>
            <div className="leader-info">
              <h2>Jitendra Kumar Jain</h2>
              <span className="leader-role">FOUNDER</span>
              <p>
                Jitendra Kumar Jain brings over two decades of business experience, along with a deep commitment to social impact. He has been actively associated with several prominent social sector organizations in the city, including Deendayal Research Institute Chitrakoot, and has served in leadership and board roles.
              </p>
              <p>
                With a strong belief in long-term, sustainable change, he envisioned initiatives focused on women’s empowerment, financial inclusion, and community development—an outlook that laid the foundation for Umang’s journey.
              </p>
              <button 
                type="button" 
                className={`btn-philosophy-toggle ${activePhilosophy.jitendra ? "active" : ""}`}
                onClick={() => togglePhilosophy("jitendra")}
              >
                {activePhilosophy.jitendra ? "Hide Philosophy" : "Founder's Philosophy"}
              </button>
              
              <div className={`philosophy-card ${activePhilosophy.jitendra ? "open" : ""}`}>
                <blockquote className="philosophy-quote">
                  "Sustainable community growth is only possible when we enable the individual household to stand on its own feet. A woman's independence is the foundation of structural social change."
                </blockquote>
              </div>
            </div>
          </div>

          {/* Leader 2 */}
          <div className="leader-card">
            <div className="leader-image-wrapper">
              <div className="leader-image-frame">
                <img src="/images/tanya.png" alt="Tanya Agarwal" className="leader-image" />
              </div>
            </div>
            <div className="leader-info">
              <h2>Tanya Agarwal</h2>
              <span className="leader-role">CO-FOUNDER</span>
              <p>
                Tanya Agarwal is the Co-Founder of Umang Harmony Welfare Society, with a background in social work from TISS and professional experience at SBI Foundation. After working in the corporate side of the development sector, she felt a strong need to move beyond structured roles and create deeper, grassroots impact.
              </p>
              <p>
                This led her to establish Umang, with a focus on enabling sustainable livelihood opportunities for rural women from underserved communities.
              </p>
              <button 
                type="button" 
                className={`btn-philosophy-toggle ${activePhilosophy.tanya ? "active" : ""}`}
                onClick={() => togglePhilosophy("tanya")}
              >
                {activePhilosophy.tanya ? "Hide Philosophy" : "Founder's Philosophy"}
              </button>
              
              <div className={`philosophy-card ${activePhilosophy.tanya ? "open" : ""}`}>
                <blockquote className="philosophy-quote">
                  "Livelihood training is not just about producing goods; it's about shifting the internal sense of worth and agency. When a woman manages her first banking ledger, a revolution begins."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
