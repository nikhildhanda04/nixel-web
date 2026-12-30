import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy · Nikxel",
  description: "What Nikxel reads, what stays on your computer, what leaves it, and who processes it.",
};

export default function Privacy() {
  return (
    <Legal tag="/* privacy */" title={<>Privacy Policy</>} updated="30 December 2026">
      <p>
        Nikxel is a desktop app for macOS and Windows that records and summarises your meetings, writes up your day and
        helps with WhatsApp, email, calendar and your ERP. This policy explains what data Nikxel handles, where it goes
        and what control you have. &ldquo;Nikxel&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean the team behind
        nikxel.ai. Questions: <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a>.
      </p>

      <h2>The short version</h2>
      <ul>
        <li><b>Most of your data lives on your computer.</b> Recordings, transcripts, minutes, day logs and settings are plain files on your machine.</li>
        <li><b>Audio never leaves your computer.</b> It is transcribed locally and the recording is deleted after processing.</li>
        <li><b>Text is processed by the AI agent you choose.</b> Nikxel does not run its own AI. It sends text (such as transcripts, chats, emails, files and ERP pages) to the AI command-line tool you install and sign in to (Claude Code, Codex, OpenCode or Antigravity), and that provider processes it under your own account and their terms.</li>
        <li><b>Our servers only hold what you share with a team, your sign-up details, and a sign-in record.</b> The record is who you are (your Google account ID, name and email) and which copy of Nikxel runs on which computer, never anything you record, write or say.</li>
        <li><b>No ads, no analytics, no selling data.</b> Apart from services you connect and teams you join, the only regular contact with our servers is the sign-in check (about once an hour while it runs, every minute while it waits for approval) described in &ldquo;Signing in to Nikxel&rdquo; below.</li>
      </ul>

      <h2>1. Data on your computer</h2>
      <p>Depending on which features you turn on, the app reads and stores the following, locally, in <code>~/.nikxel</code>, <code>~/Documents/nikxel</code> and the app&apos;s support folder:</p>
      <ul>
        <li><b>Meeting and note audio</b> from your microphone and system audio, only when you start a recording (or, if you enable it, when a call is detected). Transcribed on your device with Whisper. Raw audio is deleted after processing; transcripts and minutes are kept as files.</li>
        <li><b>Meeting speaker names</b> read from the Google Meet window while recording, and attendee emails from the calendar invite.</li>
        <li><b>Activity</b>: the name and window title of the app in front, sampled every 15 seconds. Nikxel never records what you type or what is on your screen. Keyboard events only drive the avatar&apos;s typing animation and a words-per-minute count.</li>
        <li><b>Git activity</b> (commits, branches, diffs) in folders under your projects folder, and prompts from your local Claude Code and OpenCode history, used for your day summary.</li>
        <li><b>WhatsApp</b>, through WhatsApp Web in a separate browser profile on your computer: chat previews, call history, open conversations and messages you send, so it can log your day and reply for you if you turn that on.</li>
        <li><b>Apple Reminders</b> (macOS), read and marked done on your device.</li>
        <li><b>Files</b> you drop into the chat or attach to an automation, copied into the app folder. Text is extracted on your device (including on-device OCR for images).</li>
        <li><b>A learned profile</b> of how you write, who you work with and your projects, built from your own lines in meetings, your sent WhatsApp messages and your day summaries, so replies sound like you.</li>
        <li><b>Sign-in tokens</b> for Google, your ERP and the team server, stored as files only your user account can read.</li>
      </ul>
      <p>You can delete any of these files at any time. Disconnecting an account in the app removes its stored token.</p>

      <h2>2. Data sent to your AI agent</h2>
      <p>
        To write minutes, summaries, replies and drafts, Nikxel passes text to the AI command-line tool you picked. That
        can include transcripts, day activity, git history, WhatsApp messages, email contents, ERP pages and tasks, text
        from your files and your team&apos;s project feed. The tool sends it to its provider (for example Anthropic,
        OpenAI or Google) using your account with them. Their privacy policy and terms govern that processing. Nikxel
        never receives or stores your AI account credentials.
      </p>

      <h2>3. Connected services</h2>
      <h3>Google</h3>
      <p>If you connect Google, the app asks for:</p>
      <ul>
        <li><code>calendar.readonly</code> and <code>calendar.events</code>: to see upcoming meetings and create events for follow-ups and calls you agree to in chat.</li>
        <li><code>tasks</code>: to add action items to Google Tasks.</li>
        <li><code>gmail.modify</code>: so you can ask the avatar to search and read mail, write drafts, send a draft you approve, and archive, star or mark mail read.</li>
        <li><code>openid email profile</code>: to know which account is connected.</li>
      </ul>
      <p>
        Google data goes directly between your computer and Google. Your Google token stays on your computer. When you
        connect or your sign-in renews, the sign-in code or token passes once through our server, which adds
        Nikxel&apos;s app credentials and hands Google&apos;s answer straight back without storing or logging it. We never
        store your email, calendar or tasks on our servers. If you join a team, only a Google sign-in token is sent to our
        server to confirm who you are.
      </p>
      <p>
        Nikxel&apos;s use and transfer of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>,
        including the Limited Use requirements. Google user data is used only to provide the features you use in the app,
        is passed to your own AI agent only to carry out what you asked, is never used for advertising, is never sold and
        is never used to train AI models by us.
      </p>
      <h3>ERP (such as Odoo)</h3>
      <p>
        You sign in to your ERP once in a browser. Nikxel then keeps the session cookie on your computer and uses it to
        read employees, projects and tasks, and to read (never change) up to eight sections of your ERP so it understands
        your business. That text is sent to your AI agent and the result is saved on your computer. Nikxel creates ERP
        tasks when you assign them from a summary or ask for one in chat.
      </p>
      <h3>WhatsApp</h3>
      <p>
        Nikxel uses WhatsApp Web on your computer. Your WhatsApp session stays in a browser profile on your machine. If
        you turn on auto-replies, message text is sent to your AI agent to write a reply.
      </p>

      <h2>4. Actions Nikxel can take for you</h2>
      <p>Some features act on your behalf without asking each time, when you turn them on:</p>
      <ul>
        <li><b>WhatsApp auto-replies</b> send replies for you, based on the mode you choose (during meetings, after a delay, or right away), with quiet hours, a never-reply list and a draft-only option.</li>
        <li><b>Calls agreed in WhatsApp</b> may create, move or delete a Google Calendar event (or a Jitsi link) and post the link in the chat.</li>
        <li><b>Tasks from chats</b> can be filed to Google Tasks automatically. You can turn this off in settings.</li>
        <li><b>Automations</b> you schedule run unattended. They can write Gmail drafts and create ERP tasks but never send email.</li>
      </ul>
      <p>An email is only ever sent when you explicitly say so for a specific draft. Meeting follow-ups go to Google only when you click to add them.</p>

      <h2>5. Teams and organizations</h2>
      <p>If you join an organization on the Nikxel team server, we store:</p>
      <ul>
        <li>Your name, email and Google account ID, your organization memberships and role.</li>
        <li>Day summaries you choose to send, after you review them and untick anything you don&apos;t want shared.</li>
        <li>Meeting minutes you choose to share to a project. Transcripts and audio are never uploaded.</li>
        <li>Device sign-in tokens (stored only as a one-way hash).</li>
      </ul>
      <p>
        Who sees what depends on roles your organization sets. Everyone on a project sees minutes and day items shared to
        it, with your name. Roles with the right permission can see teammates&apos; day summaries or every project.
        Organization admins control their organization&apos;s data. You can unshare any meeting, delete a sent day, and
        leave an organization with the option to delete what you shared. If an admin removes you, content you already
        shared stays with the organization unless you ask us to delete it.
      </p>

      <h2>6. Website, sign-up and email</h2>
      <ul>
        <li>The website uses no analytics, no tracking and no advertising cookies.</li>
        <li>When you sign up we store your email, name (if you use Google), how you signed up, verification status and whether you&apos;re subscribed. Google sign-up only asks for your name and email.</li>
        <li>A short-lived cookie is set during Google sign-in to protect it from forgery. The admin dashboard uses a secure sign-in cookie.</li>
        <li>We email you a verification link, your download links and, occasionally, product news. Every email has an unsubscribe link.</li>
        <li>Our team gets an internal notification (name and email) when someone new signs up.</li>
        <li>If you create a custom avatar from a photo, the photo is resized and sent through our server to Google Gemini to draw it. We don&apos;t store the photo.</li>
      </ul>

      <h2>7. Signing in to Nikxel</h2>
      <p>
        Nikxel asks you to sign in with Google before it starts. When you do, and about once an hour while it runs
        (every minute while it waits for approval), it sends our server your Google account ID, name and email, a
        random ID for this copy of Nikxel, this computer&apos;s name and type, the Nikxel version, and the time. We
        use this only to decide whether your copy may run and to see who uses Nikxel. When you ask for access, our
        team gets a message with your name and email. Nothing you record, write or say is sent.
      </p>

      <h2>8. Who processes data for us</h2>
      <ul>
        <li><b>Amazon Web Services</b>: hosts our database.</li>
        <li><b>Vercel</b>: hosts the admin dashboard.</li>
        <li><b>Google</b>: email delivery, Google sign-in, and Gemini for custom avatars.</li>
        <li><b>Slack or Discord</b>: internal sign-up and access-request notifications.</li>
      </ul>
      <p>We don&apos;t sell or rent personal data, and we don&apos;t share it for advertising.</p>

      <h2>9. Keeping and deleting data</h2>
      <p>
        Data on your computer is yours to keep or delete. On our servers we keep your account, sign-up, sign-in record and
        shared team content until you ask us to delete it, or until your organization deletes it. To delete your account and
        everything we hold about you, or to get a copy of it, email <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a> from
        the address on your account. We&apos;ll do it within 30 days. Depending on where you live, you may have further
        rights to access, correct, delete or object to processing of your data. Contact us to use them.
      </p>

      <h2>10. Security</h2>
      <p>
        Connections to our servers use HTTPS. Sign-in tokens are stored hashed on our side and as owner-only files on
        your computer. No system is perfectly secure, so please keep your computer and accounts protected.
      </p>

      <h2>11. Children</h2>
      <p>Nikxel is not for children under 16, and we don&apos;t knowingly collect their data.</p>

      <h2>12. Recording other people</h2>
      <p>
        Recording laws differ by country and state, and some require everyone on a call to agree. You are responsible
        for telling people and getting their consent before recording them or letting Nikxel reply to them.
      </p>

      <h2>13. Changes</h2>
      <p>
        If we change this policy we&apos;ll update the date above, and for significant changes we&apos;ll tell you by
        email or in the app. See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    </Legal>
  );
}
