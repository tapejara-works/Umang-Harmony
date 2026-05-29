import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Only scroll to top if there isn't a direct anchor hash link in the URL
    if (!hash) {
      const html = document.documentElement;
      const originalScrollBehavior = html.style.scrollBehavior;
      
      // Temporarily disable smooth scrolling to force an instant viewport snap
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      
      // Restore smooth scroll behavior for in-page anchors in a quick deferred macrotask
      const timeoutId = setTimeout(() => {
        html.style.scrollBehavior = originalScrollBehavior;
      }, 50);

      return () => clearTimeout(timeoutId);
    }
  }, [pathname, hash]);

  return null;
}
