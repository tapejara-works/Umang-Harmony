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

  useEffect(() => {
    api
      .getGetInvolved()
      .then(setCards)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!loading && location.hash === "#partner") {
      setTimeout(() => {
        const el = document.getElementById("partner");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }, [location, loading]);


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
              <button type="button" className="btn-cta">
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
    </div>
  );
}
