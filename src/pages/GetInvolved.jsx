import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { api } from "../api";
import "./GetInvolved.css";

const icons = {
  volunteer: (
    <svg viewBox="0 0 120 100" className="card-icon" aria-hidden="true">
      <circle cx="60" cy="50" r="35" fill="#e8f5e9" />
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <ellipse
          key={i}
          cx={60 + 28 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 28 * Math.sin((angle * Math.PI) / 180)}
          rx="12"
          ry="16"
          fill={["#f4a623", "#2d6a4f", "#e6a817", "#40916c", "#c45c26"][i]}
          transform={`rotate(${angle} ${60 + 28 * Math.cos((angle * Math.PI) / 180)} ${50 + 28 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
    </svg>
  ),
  corporate: (
    <svg viewBox="0 0 120 100" className="card-icon" aria-hidden="true">
      <rect x="15" y="30" width="45" height="35" rx="4" fill="#e3f2fd" stroke="#2d6a4f" strokeWidth="2" />
      <rect x="60" y="20" width="45" height="45" rx="4" fill="#fff3e0" stroke="#d4a017" strokeWidth="2" />
      <path d="M38 48 L82 42" stroke="#2d6a4f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="38" cy="48" r="8" fill="#f4a623" />
      <circle cx="82" cy="42" r="8" fill="#2d6a4f" />
    </svg>
  ),
  donation: (
    <svg viewBox="0 0 120 100" className="card-icon" aria-hidden="true">
      <rect x="30" y="35" width="60" height="45" rx="4" fill="#e8f5e9" stroke="#2d6a4f" strokeWidth="2" />
      <text x="60" y="62" textAnchor="middle" fontSize="10" fill="#2d6a4f" fontWeight="bold">
        DONATIONS
      </text>
      <rect x="42" y="20" width="20" height="14" rx="2" fill="#d4a017" />
      <rect x="58" y="15" width="24" height="16" rx="2" fill="#40916c" />
    </svg>
  ),
};

export default function GetInvolved() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  
  // Donation Modal state
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState({ account: false, ifsc: false });

  useEffect(() => {
    api
      .getGetInvolved()
      .then(setCards)
      .finally(() => {
        setLoading(false);
        if (!location.hash) {
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "instant" });
          }, 0);
        }
      });
  }, [location.hash]);

  useEffect(() => {
    if (!loading && location.hash === "#partner") {
      setTimeout(() => {
        const el = document.getElementById("partner");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }, [location, loading]);

  // Lock scroll when donation modal is open
  useEffect(() => {
    if (isDonationModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDonationModalOpen]);

  const handleCtaClick = (cardId) => {
    if (cardId === "donation") {
      setIsDonationModalOpen(true);
      return;
    }

    const partnerSection = document.getElementById("partner");
    if (partnerSection) {
      partnerSection.scrollIntoView({ behavior: "smooth" });
    }

    if (cardId === "volunteer") {
      setForm((f) => ({
        ...f,
        message: "I am interested in volunteering with Umang Harmony. I would like to contribute my skills in financial literacy, marketing, and design. Please let me know how I can get involved!"
      }));
      const nameInput = document.getElementById("partner-name");
      if (nameInput) setTimeout(() => nameInput.focus(), 800);
    } else if (cardId === "corporate") {
      setForm((f) => ({
        ...f,
        message: "We would like to partner with Umang Harmony Welfare Society as part of our Corporate Social Responsibility (CSR) initiatives to scale women-led livelihood clusters. Let's discuss details."
      }));
      const orgInput = document.getElementById("partner-org");
      if (orgInput) setTimeout(() => orgInput.focus(), 800);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    try {
      const res = await api.postPartner(form);
      setSubmitStatus({ type: "success", message: res.message });
      setForm({ name: "", email: "", organization: "", message: "" });
    } catch (err) {
      setSubmitStatus({ type: "error", message: err.message });
    }
  };

  if (loading) return <p className="page-loading">Loading…</p>;

  return (
    <div className="get-involved-page">
      <section className="container involved-cards-section">
        <header className="page-header">
          <h1>Get Involved</h1>
          <p>Join us in creating pathways for women to lead independent lives.</p>
        </header>
        <div className="involved-grid">
          {cards.map((card) => (
            <article key={card.id} className="involved-card">
              <div className="involved-card-icon">
                {icons[card.id] ?? icons.volunteer}
              </div>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <button 
                type="button" 
                className="btn-cta"
                onClick={() => handleCtaClick(card.id)}
              >
                {card.cta}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="partner" className="partner-section">
        <div className="container partner-inner">
          <h2>Partner With Us</h2>
          <p>
            Tell us about your organization or how you would like to support our
            mission.
          </p>
          <form className="partner-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Name *
                <input
                  id="partner-name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                />
              </label>
              <label>
                Email *
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                />
              </label>
            </div>
            <label>
              Organization
              <input
                id="partner-org"
                value={form.organization}
                onChange={(e) =>
                  setForm((f) => ({ ...f, organization: e.target.value }))
                }
              />
            </label>
            <label>
              Message
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
              />
            </label>
            <button type="submit" className="btn-partner-submit">
              Send inquiry
            </button>
            {submitStatus && (
              <p
                className={
                  submitStatus.type === "success"
                    ? "form-success"
                    : "form-error"
                }
              >
                {submitStatus.message}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Premium Donations Modal */}
      {isDonationModalOpen && (
        <div className="donation-modal-overlay" onClick={() => setIsDonationModalOpen(false)}>
          <div className="donation-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={() => setIsDonationModalOpen(false)}
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="modal-header">
              <span className="section-badge">SUPPORT OUR MISSION</span>
              <h2>Support Umang Harmony</h2>
              <p>Every single contribution enables a rural woman in Satna to earn her first income and live with dignity.</p>
            </div>
            
            <div className="modal-content">
              <div className="bank-details-box">
                <h3>Direct Bank Transfer (NEFT/IMPS)</h3>
                <div className="detail-row">
                  <span className="detail-label">ACCOUNT NAME</span>
                  <span className="detail-value font-heavy">Umang Harmony Welfare Society</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">BANK NAME</span>
                  <span className="detail-value">State Bank of India (SBI)</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">ACCOUNT NUMBER</span>
                  <div className="detail-copy-wrap">
                    <span className="detail-value text-mono">39201920192</span>
                    <button 
                      type="button" 
                      className={`copy-btn ${isCopied.account ? "copied" : ""}`}
                      onClick={() => {
                        navigator.clipboard.writeText("39201920192");
                        setIsCopied(c => ({ ...c, account: true }));
                        setTimeout(() => setIsCopied(c => ({ ...c, account: false })), 2000);
                      }}
                    >
                      {isCopied.account ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-label">IFSC CODE</span>
                  <div className="detail-copy-wrap">
                    <span className="detail-value text-mono">SBIN0001234</span>
                    <button 
                      type="button" 
                      className={`copy-btn ${isCopied.ifsc ? "copied" : ""}`}
                      onClick={() => {
                        navigator.clipboard.writeText("SBIN0001234");
                        setIsCopied(c => ({ ...c, ifsc: true }));
                        setTimeout(() => setIsCopied(c => ({ ...c, ifsc: false })), 2000);
                      }}
                    >
                      {isCopied.ifsc ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="upi-details-box">
                <h3>UPI Quick Transfer</h3>
                <div className="upi-qr-placeholder">
                  <div className="qr-box-mock">
                    <svg viewBox="0 0 100 100" className="mock-qr-svg">
                      <rect x="10" y="10" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="15" y="15" width="10" height="10" fill="currentColor" />
                      <rect x="70" y="10" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="75" y="15" width="10" height="10" fill="currentColor" />
                      <rect x="10" y="70" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="15" y="75" width="10" height="10" fill="currentColor" />
                      <rect x="40" y="20" width="6" height="12" fill="currentColor" />
                      <rect x="50" y="15" width="8" height="6" fill="currentColor" />
                      <rect x="42" y="38" width="12" height="6" fill="currentColor" />
                      <rect x="25" y="45" width="6" height="18" fill="currentColor" />
                      <rect x="55" y="55" width="20" height="6" fill="currentColor" />
                      <rect x="65" y="45" width="6" height="20" fill="currentColor" />
                      <rect x="45" y="75" width="18" height="6" fill="currentColor" />
                      <rect x="75" y="75" width="10" height="10" fill="currentColor" />
                    </svg>
                    <span className="qr-scan-label">Scan QR to Pay</span>
                  </div>
                </div>
                <div className="upi-id-wrap">
                  <span className="upi-label">UPI ID:</span>
                  <span className="upi-value text-mono">umangharmony@sbi</span>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <p className="donation-note">
                * All donations are tax-deductible under Section 80G of the Income Tax Act. A receipt will be sent to your registered email address once the transfer is verified.
              </p>
              <button className="btn-modal-done" onClick={() => setIsDonationModalOpen(false)}>
                I have made a contribution
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
