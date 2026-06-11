import { useEffect } from "react";
import "./About.css";

export default function About() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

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
            <p>
              In such a scenario, we empower these women through livelihood opportunities, financial literacy, access to banking services, and government entitlements—helping them achieve economic independence, confidence, and long-term well-being.
            </p>
          </div>
          <div className="about-image-wrapper">
            <img 
              src="/images/Why we exist picture.jpg" 
              alt="Rural women participating in a community meet and livelihood program" 
              className="about-rounded-image"
            />
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Section */}
      <section className="about-vision-mission">
        <div className="container vision-mission-grid">
          <div className="vision-card">
            <h2>Vision</h2>
            <p>
              Over the next five years, Umang Harmony aims to reach over <strong>5,000 women</strong>, expanding its work across multiple districts and states, and deepening its presence across rural communities. We envision building a strong grassroots ecosystem where women have access to opportunities, knowledge, and support systems that enable them to lead independent and informed lives.
            </p>
            <blockquote className="vision-quote">
              "When women earn, families prosper.<br />When women lead, communities transform."
            </blockquote>
          </div>
          
          <div className="mission-card">
            <h2>Mission</h2>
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

        {/* 360° Support Model Image */}
        <div className="model-image-wrapper">
          <img 
            src="/images/360 support.png" 
            alt="The 360° Support Model: Community-Led Design, Collective Strength, Market Linkages, Skills & Ongoing Support" 
            className="model-image"
          />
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
                src="/images/Beyond generating incomes.jpg" 
                alt="Rural financial literacy session showing women participating and learning" 
                className="about-illustration-image"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
