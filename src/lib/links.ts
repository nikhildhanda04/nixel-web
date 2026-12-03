export const REPO = "https://github.com/nikhildhanda04/nikxel";

/** nikxel-api, where the sign-up form posts and Google sign-in starts. */
export const API = process.env.NEXT_PUBLIC_API_URL ?? "";

/** "Book a demo": an email to the team with the subject and the questions filled in. */
export const DEMO =
  "mailto:hi@nikxel.ai?subject=" +
  encodeURIComponent("Nikxel demo for our team") +
  "&body=" +
  encodeURIComponent("Company:\nTeam size:\nTools we use (Google, WhatsApp, ERP):\nA good time for a call:\n");
