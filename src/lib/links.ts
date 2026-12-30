export const REPO = "https://github.com/nikhildhanda04/nikxel";

/** nikxel-api, where the sign-up form posts and Google sign-in starts. */
export const API = process.env.NEXT_PUBLIC_API_URL ?? "";

/** The public "latest release" files in nikxel-releases: every release (release.sh) fills these two names, so the links never change. */
export const DOWNLOAD_MAC = "https://github.com/nikhildhanda04/nikxel-releases/releases/latest/download/Nikxel-mac.dmg";
export const DOWNLOAD_WIN = "https://github.com/nikhildhanda04/nikxel-releases/releases/latest/download/Nikxel-windows.exe";

/** "Book a demo": an email to the team with the subject and the questions filled in. */
export const DEMO =
  "mailto:hi@nikxel.ai?subject=" +
  encodeURIComponent("Nikxel demo for our team") +
  "&body=" +
  encodeURIComponent("Company:\nTeam size:\nTools we use (Google, WhatsApp, ERP):\nA good time for a call:\n");
