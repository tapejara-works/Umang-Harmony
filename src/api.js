import emailjs from "@emailjs/browser";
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
    const { name, email, organization, message } = body ?? {};
    if (!name || !email) {
      throw new Error("Name and email are required");
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      if (import.meta.env.PROD) {
        console.error("EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are missing in production!");
        throw new Error("Contact service is temporarily misconfigured. Please try again later.");
      }
      console.warn("EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are missing. Simulating successful form submission.");
      await delay(500);
      return { success: true, message: "Thank you. We will be in touch soon. (Simulation)" };
    }

    try {
      const formattedMessage = organization
        ? `Organization: ${organization}\n\nMessage:\n${message || "No message provided."}`
        : (message || "No message provided.");

      const templateParams = {
        from_name: name,
        from_email: email,
        organization: organization || "N/A",
        message: formattedMessage,
      };

      const result = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (result.status === 200) {
        return { success: true, message: "Thank you! Your inquiry has been sent successfully." };
      } else {
        throw new Error(`EmailJS responded with status: ${result.status}`);
      }
    } catch (error) {
      console.error("Failed to send email via EmailJS:", error);
      throw new Error(error.text || error.message || "Failed to send email. Please try again later.");
    }
  },
};

