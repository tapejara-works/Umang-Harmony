const API_BASE = import.meta.env.VITE_API_URL || "";

async function fetchJson(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getHome: () => fetchJson("/api/home"),
  getAbout: () => fetchJson("/api/about"),
  getImpactStories: () => fetchJson("/api/impact-stories"),
  getImpactStory: (slug) => fetchJson(`/api/impact-stories/${slug}`),
  getHighlights: () => fetchJson("/api/highlights"),
  getHighlight: (slug) => fetchJson(`/api/highlights/${slug}`),
  getGetInvolved: () => fetchJson("/api/get-involved"),
  getSite: () => fetchJson("/api/site"),
  postPartner: (body) =>
    fetch(`${API_BASE}/api/partner`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      return data;
    }),
};
