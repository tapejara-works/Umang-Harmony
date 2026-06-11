import { useEffect } from "react";
import { boardMembers } from "../data/content.js";
import "./Leadership.css";

export default function Leadership() {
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
        <div className="leadership-hero-content container">
          <span className="leadership-hero-badge">Governance & Vision</span>
          <h1>Our Leadership</h1>
          <p className="leadership-hero-subtitle">
            Meet the visionaries, founders, and trustees guiding Umang Harmony Welfare Society toward sustainable community growth.
          </p>
        </div>
      </section>

      {/* 2. Founders Section */}
      <section className="leadership-section container">
        <header className="leadership-header">
          <span className="section-badge">FOUNDERS</span>
          <h2>The Visionaries</h2>
          <p className="leadership-section-desc">
            Guiding our mission with grassroots experience, professional rigor, and a commitment to systemic change.
          </p>
        </header>

        <div className="founders-grid">
          {/* Founder 1: Jitendra Kumar Jain */}
          <div className="founder-profile">
            <div className="founder-image-container">
              <img src="/images/founders/Founder- Jitendra Jain.png" alt="Jitendra Kumar Jain" className="founder-img" />
            </div>
            <span className="founder-tag">FOUNDER</span>
            <h3>Jitendra Kumar Jain</h3>
            <p className="founder-excerpt">
              Brings over two decades of business experience and a deep commitment to social impact, having served in leadership roles at Deendayal Research Institute Chitrakoot. His vision of sustainable community development laid the foundation for Umang.
            </p>
          </div>

          {/* Founder 2: Tanya Agarwal */}
          <div className="founder-profile">
            <div className="founder-image-container">
              <img src="/images/founders/Founder- Tanya Agarwal.png" alt="Tanya Agarwal" className="founder-img" />
            </div>
            <span className="founder-tag">CO-FOUNDER</span>
            <h3>Tanya Agarwal</h3>
            <p className="founder-excerpt">
              A TISS social work graduate with professional development experience at the SBI Foundation. Her passion for grassroots impact led her to co-found Umang, focusing on expanding sustainable livelihood opportunities for rural women.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Board of Directors Section */}
      <section className="board-section">
        <div className="container">
          <header className="board-header">
            <span className="section-badge">GOVERNANCE</span>
            <h2>Board Members</h2>
            <p className="board-subtitle">Guiding our governance and ensuring transparency & strategic alignment</p>
          </header>

          <div className="board-grid">
            {boardMembers.map((member, idx) => {
              const initials = member
                .split(" ")
                .map((n) => n[0])
                .join("");
              return (
                <div key={idx} className="board-member-card">
                  <div className="board-card-pattern" />
                  <div className="board-member-avatar">
                    <span className="avatar-initials">{initials}</span>
                  </div>
                  <h3>{member}</h3>
                  <span className="board-member-role">Board Member</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
