import {
  site,
  stats,
  hero,
  about,
  impactStories,
  highlights,
  getInvolved,
  footer,
} from "./data/content.js";

// Helper to simulate slight network latency for realistic state transitions
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  getHome: async () => {
    await delay(100);
    return { hero, stats };
  },
  getAbout: async () => {
    await delay(100);
    return about;
  },
  getImpactStories: async () => {
    await delay(100);
    return impactStories;
  },
  getImpactStory: async (slug) => {
    await delay(100);
    const story = impactStories.find((s) => s.slug === slug);
    if (!story) throw new Error("Story not found");
    return story;
  },
  getHighlights: async () => {
    await delay(100);
    return highlights;
  },
  getHighlight: async (slug) => {
    await delay(100);
    const item = highlights.find((h) => h.slug === slug);
    if (!item) throw new Error("Highlight not found");
    return item;
  },
  getGetInvolved: async () => {
    await delay(100);
    return getInvolved;
  },
  getSite: async () => {
    await delay(100);
    return { site, footer };
  },
  postPartner: async (body) => {
    await delay(500);
    const { name, email } = body ?? {};
    if (!name || !email) {
      throw new Error("Name and email are required");
    }
    console.log("[Partner inquiry simulated client-side]", body);
    
    // In the future, you can integrate this with Formspree, EmailJS, etc.
    // e.g., return fetch("https://formspree.io/f/your_form_id", ...)
    
    return { success: true, message: "Thank you. We will be in touch soon." };
  },
};

