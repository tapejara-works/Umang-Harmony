import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./About.css";

export default function About() {
  const location = useLocation();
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
    if (location.hash === "#leadership") {
      const el = document.getElementById("leadership");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  return (
    <div className="about-page">
      {/* 1. Grid Hero Section */}
      <section className="about-hero" id="top">
        <div className="about-hero-grid">
          <div className="about-hero-panel" style={{ backgroundImage: "url(/images/wicks-making.jpg)" }} />
          <div className="about-hero-panel" style={{ backgroundImage: "url(/images/meera.jpg)" }} />
          <div className="about-hero-panel" style={{ backgroundImage: "url(/images/sunita.jpg)" }} />
          <div className="about-hero-panel" style={{ backgroundImage: "url(/images/asha.jpg)" }} />
        </div>
        <div className="about-hero-overlay" />
        <div className="about-hero-content container">
          <span className="about-hero-badge">OUR JOURNEY</span>
          <h1>UMANG HARMONY WELFARE SOCIETY</h1>
        </div>
      </section>

      {/* 2. Why We Exist Section */}
      <section className="about-section why-we-exist container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-badge">PURPOSE</span>
            <h2>Why we exist</h2>
            <p>
              In the rural landscapes of Satna and Maihar, many women face a dual challenge: severe financial hardship and restricted mobility. With annual household incomes often falling below <strong>₹20,000</strong>, the need for financial independence is urgent.
            </p>
            <p>
              However, traditional employment often requires leaving the home—an impossibility for many due to household responsibilities and cultural constraints.
            </p>
          </div>
          <div className="about-image-wrapper">
            <img 
              src="/images/four-women.png" 
              alt="Rural Indian women sitting together outside, sharing a happy moment" 
              className="about-rounded-image"
            />
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Section */}
      <section className="about-vision-mission">
        <div className="container vision-mission-grid">
          <div className="vision-card">
            <span className="section-badge">VISION</span>
            <h2>Our Vision for the Future</h2>
            <p>
              Over the next five years, Umang Harmony aims to reach over <strong>5,000 women</strong>, expanding its work across multiple districts and states, and deepening its presence across rural communities. We envision building a strong grassroots ecosystem where women have access to opportunities, knowledge, and support systems that enable them to lead independent and informed lives.
            </p>
            <blockquote className="vision-quote">
              "When women earn, families prosper. When women lead, communities transform."
            </blockquote>
          </div>
          
          <div className="mission-card">
            <span className="section-badge">MISSION</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to enable rural women to build independent and informed lives by expanding access to livelihood opportunities, strengthening financial awareness, and improving access to government schemes and essential services.
            </p>
          </div>
        </div>
      </section>

      {/* 4. The 360° Support Model Section */}
      <section className="about-model-section container">
        <div className="model-intro">
          <span className="section-badge">STRATEGY</span>
          <h2>The 360° Support Model</h2>
          <p>
            We do not just provide work; we build an ecosystem of self-reliance. Our strategy is built on four core pillars:
          </p>
        </div>

        {/* CSS-based Circular Wheel */}
        <div className="wheel-outer-wrapper">
          <div className="wheel-container">
            <div className="wheel-grid">
              <div className="quadrant quadrant--tl">
                <div className="quadrant-content">
                  <h3>Community-Led Design</h3>
                  <p>Grounded in local realities through continuous engagement with women and communities.</p>
                </div>
              </div>
              
              <div className="quadrant quadrant--tr">
                <div className="quadrant-content">
                  <h3>Collective Strength</h3>
                  <p>Building peer groups that foster shared learning, support and accountability.</p>
                </div>
              </div>
              
              <div className="quadrant quadrant--bl">
                <div className="quadrant-content">
                  <h3>Market Linkages</h3>
                  <p>Ensuring consistent income with direct market connections and reduced dependency on intermediaries.</p>
                </div>
              </div>
              
              <div className="quadrant quadrant--br">
                <div className="quadrant-content">
                  <h3>Skills & Ongoing Support</h3>
                  <p>Providing hands-on training, quality inputs, and regular on-ground mentoring.</p>
                </div>
              </div>
            </div>
            
            <div className="wheel-center">
              <div className="wheel-center-inner">
                <span className="center-subtitle">OUR APPROACH</span>
                <h4>The 360° Support Model</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Beyond Generating Incomes Section */}
      <section className="about-financial-literacy">
        <div className="container">
          <div className="about-grid financial-grid">
            <div className="about-content">
              <span className="section-badge">FINANCIAL EMPOWERMENT</span>
              <h2>BEYOND GENERATING INCOMES:</h2>
              <p className="about-subtitle">
                Earning is just the beginning. Lasting empowerment comes from the ability to manage, save, and make informed financial decisions.
              </p>
              <p className="financial-body">
                At Umang Harmony, every woman participates in practical, easy to understand financial literacy sessions designed around her daily realities. These sessions build essential financial skills and confidence, enabling women to better manage their income and make informed decisions. We focus on savings habits, household budgeting, and understanding banking so that earning becomes a foundation for long-term independence—not just a monthly paycheck.
              </p>
            </div>
            <div className="about-image-wrapper">
              <img 
                src="/images/financial-literacy.png" 
                alt="Illustration of rural financial literacy classroom" 
                className="about-illustration-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Leadership Section */}
      <section className="about-leadership container" id="leadership">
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
                Tanya Agarwal is the Founder of Umang Harmony Welfare Society, with a background in social work from TISS and professional experience at SBI Foundation. After working in the corporate side of the development sector, she felt a strong need to move beyond structured roles and create deeper, grassroots impact.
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
