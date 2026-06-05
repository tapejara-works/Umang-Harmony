import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Umang Harmony";
  }, []);

  return (
    <div className="not-found-page">
      <div className="not-found-content container">
        <div className="not-found-code">404</div>
        <h2>Page Not Found</h2>
        <p>
          The pathway you are looking for doesn't exist or has been moved. Let's
          get you back to supporting rural women's empowerment.
        </p>
        <Link to="/" className="btn-home">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
