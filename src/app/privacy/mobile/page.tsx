import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Mobile Privacy Policy · Nikxel",
  description: "What the Nikxel apps for Android and iPhone keep on your phone, what they send, and how to delete your account.",
};

export default function MobilePrivacy() {
  return (
    <Legal tag="/* privacy/mobile */" title={<>Nikxel Mobile Privacy Policy</>} updated="30 December 2026">
      <p>
        This policy covers the Nikxel apps for Android and iPhone. The desktop app and website are covered by the policy
        at <Link href="/privacy">nikxel.ai/privacy</Link>. &ldquo;Nikxel&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo;
        mean the team behind nikxel.ai. Questions: <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a>.
      </p>

      <h2>The short version</h2>
      <ul>
        <li><b>Your recordings stay on your phone.</b> Speech is turned into text on the phone. Nikxel never uploads your audio.</li>
        <li><b>You choose the AI.</b> Text is sent only to the AI you pick, to write your notes and answer your questions.</li>
        <li><b>Sync goes straight to your computer.</b> It uses your own Wi-Fi and does not pass through our servers.</li>
        <li><b>An account is optional.</b> Our servers hold only your sign-in details and what you choose to share with a team.</li>
        <li><b>No ads, and we never sell your data.</b></li>
      </ul>

      <h2>1. Data on your phone</h2>
      <p>Nikxel stores these on your phone:</p>
      <ul>
        <li>Recordings you start, or audio files you add. The audio is kept next to the notes so you can listen back. You can turn this off with &ldquo;Keep the audio&rdquo; in Settings, and the audio is then deleted after the notes are written.</li>
        <li>Transcripts, notes, action items and day reviews.</li>
        <li>Reminders, chat history, automations and settings.</li>
        <li>Your Claude API key, if you add one, and your sign-in and pairing keys. These are kept in the phone&apos;s protected storage.</li>
      </ul>
      <p>On Android, the speech model is downloaded once from Hugging Face. On iPhone, Apple&apos;s on-device speech recognition is used.</p>

      <h2>2. Permissions</h2>
      <p>Nikxel uses a permission only for the feature it belongs to. You can turn any of them off in your phone&apos;s settings.</p>
      <ul>
        <li><b>Microphone:</b> to record when you start a recording.</li>
        <li><b>Calendar:</b> to show your events, remind you before them, and add events you ask for.</li>
        <li><b>Notifications:</b> for reminders and recording status.</li>
        <li><b>Local network or Wi-Fi:</b> to find and sync with your computer.</li>
      </ul>
      <p>Only on Android:</p>
      <ul>
        <li><b>Phone sound:</b> to add the phone&apos;s own sound to a recording, if you turn it on and accept Android&apos;s prompt.</li>
        <li><b>Display over other apps:</b> for the floating bubble, if you turn it on.</li>
        <li><b>Alarms &amp; reminders:</b> to show your reminders on time, if you allow it. Without it, reminders may come late.</li>
        <li><b>Usage access:</b> to include in your day review which apps you used and for how long, if you turn it on.</li>
      </ul>
      <p>Only on iPhone:</p>
      <ul>
        <li><b>Reminders:</b> to show reminders that are due and add the ones you ask for.</li>
        <li><b>Speech recognition:</b> to turn recordings into text on the phone.</li>
      </ul>
      <p>Nikxel does not read your SMS messages or the notifications of other apps.</p>

      <h2>3. The AI you choose</h2>
      <p>To write notes and answer questions, Nikxel sends text to the AI you pick in Settings:</p>
      <ul>
        <li><b>Your computer:</b> the text goes over your Wi-Fi to Nikxel on your paired computer, and the AI tool there processes it under your own account with that provider.</li>
        <li><b>Claude with your own API key:</b> the text goes directly from your phone to Anthropic, under your own agreement with them.</li>
        <li><b>AI on your phone:</b> Gemini Nano on Android or Apple Intelligence on iPhone, where the phone supports it. The text is processed on the phone.</li>
      </ul>
      <p>
        The text can include transcripts, notes, your questions, calendar events, reminders, shared notes from your team
        and, if you allow it, app usage on Android or mail on iPhone. Audio is never sent.
      </p>
      <p>AI can make mistakes. Please check important notes before you rely on them.</p>

      <h2>4. Sync with your computer</h2>
      <p>
        If you pair a computer, your notes, day reviews and tasks are sent directly between the phone and that computer
        over your Wi-Fi. The connection is encrypted and works only with the computer you paired. We cannot see this
        data. You can stop at any time with &ldquo;Forget this computer&rdquo;.
      </p>

      <h2>5. Your Nikxel account and team</h2>
      <p>You can use Nikxel without an account. If you sign in with Google, we receive and store:</p>
      <ul>
        <li>Your name, email address and Google account ID.</li>
        <li>Your organization memberships and role, if you have any.</li>
        <li>Sign-in tokens for your phone, stored only as a one-way hash.</li>
      </ul>
      <p>If you belong to an organization, we also store what you choose to send:</p>
      <ul>
        <li>Meeting notes you share to a project. Transcripts and audio are never uploaded.</li>
        <li>Day summaries you send, after you review them.</li>
      </ul>
      <p>
        People in your organization can see what is shared, depending on the roles your organization sets. You can
        unshare meeting notes and delete a day you sent. If an admin removes you, what you already shared stays with the
        organization unless you ask us to delete it.
      </p>

      <h2>6. Google services</h2>
      <p>
        <b>Google sign-in on Android</b> asks only for your name, email address and profile. The calendar on Android is
        the one already on your phone.
      </p>
      <p><b>Connecting Google on iPhone</b> is optional. If you connect it, the app can ask for:</p>
      <ul>
        <li>Calendar, to show your events and create the ones you ask for.</li>
        <li>Google Tasks, to add action items.</li>
        <li>Gmail, so you can ask Nikxel to search and read mail, write drafts, send a draft you approve, and archive, star or mark mail as read.</li>
      </ul>
      <p>
        This data goes directly between your iPhone and Google. During sign-in, a code or token passes once through our
        server, which returns Google&apos;s answer without storing it. We never store your email, calendar or tasks on
        our servers.
      </p>
      <p>
        Nikxel&apos;s use and transfer of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
        including the Limited Use requirements. This data is used only for the features you use, is passed to your chosen
        AI only to carry out what you asked, and is never sold, used for advertising or used by us to train AI models.
      </p>
      <p>
        <b>ML Kit on Android</b> is a Google library used for on-device AI. It sends Google diagnostic data, such as the
        device model, app version, performance and a device or app identifier. See{" "}
        <a href="https://developers.google.com/ml-kit/android-data-disclosure">Google&apos;s ML Kit disclosure</a>.
      </p>
      <p>We do not add any analytics or advertising of our own.</p>

      <h2>7. Who processes data for us</h2>
      <ul>
        <li>Amazon Web Services hosts our database.</li>
        <li>Google provides sign-in.</li>
      </ul>
      <p>We do not sell or rent personal data, and we do not share it for advertising.</p>

      <h2>8. Keeping and deleting data</h2>
      <p>
        Data on your phone is kept until you delete it. Deleting a note removes it from the phone. If you made it on the
        phone, it is also removed from your paired computer at the next sync. Uninstalling the app removes what it stored
        on the phone.
      </p>
      <p>
        On our servers, we keep your account and shared team content until you ask us to delete it, or until your
        organization deletes it.
      </p>

      <h2 id="delete-account">9. Delete your Nikxel account</h2>
      <p>
        <b>In the app:</b> go to Settings → Account → Delete account and type the email address on your account to
        confirm. Your account is deleted straight away.
      </p>
      <p>
        <b>Without the app:</b> email <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a> from the address on your account,
        with the subject <b>Delete my account</b>. We will delete it within 30 days.
      </p>
      <p>Either way, we delete from our servers:</p>
      <ul>
        <li>Your name, email address and Google account ID.</li>
        <li>Your organization memberships, roles and places on projects.</li>
        <li>The sign-in tokens of every phone and computer signed in as you.</li>
        <li>The meeting notes and day summaries you shared with a team, and any pages you shared as a link.</li>
        <li>Your website sign-up and newsletter subscription.</li>
      </ul>
      <p>
        An organization that you own and no one else is in is deleted with your account. If you own an organization
        that other people are in, hand it over to someone else or delete the organization first; the app tells you which.
        Organizations you are only a member of carry on without you, and other people&apos;s data is not touched.
      </p>
      <p>Notes and recordings on your own phone and computer are not on our servers, so delete those yourself.</p>
      <p>
        You can also ask us for a copy of your data. Depending on where you live, you may have more rights to access,
        correct, delete or object to the use of your data. Email us to use them.
      </p>

      <h2>10. Security</h2>
      <p>
        Connections to our servers, to the AI provider and to your computer are encrypted. No system is perfectly secure,
        so please keep your phone locked and your accounts protected.
      </p>

      <h2>11. Children</h2>
      <p>Nikxel is not for children under 16, and we do not knowingly collect their data.</p>

      <h2>12. Recording other people</h2>
      <p>
        Recording laws differ by country and state, and some require everyone to agree. You are responsible for telling
        people and getting their consent before you record them.
      </p>

      <h2>13. Changes</h2>
      <p>
        If we change this policy, we will update the date above. For significant changes, we will tell you by email or
        in the app.
      </p>
    </Legal>
  );
}
