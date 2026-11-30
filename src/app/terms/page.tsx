import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Terms of Service · Nikxel",
  description: "The rules for using the Nikxel app, website and team server.",
};

export default function Terms() {
  return (
    <Legal tag="/* terms */" title={<>Terms of <span className="bub">Service</span></>} updated="30 November 2026">
      <p>
        These terms cover your use of the Nikxel desktop app, the nikxel.ai website and the Nikxel team server
        (together, &ldquo;Nikxel&rdquo;). By using Nikxel you agree to them. If you use Nikxel for an organization, you
        agree on its behalf and confirm you&apos;re allowed to. Questions: <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a>.
      </p>

      <h2>1. Who can use Nikxel</h2>
      <p>You must be at least 16 and able to agree to these terms. You&apos;re responsible for your account and the computers you install Nikxel on.</p>

      <h2>2. The app and its licence</h2>
      <p>
        Nikxel is currently free. The desktop app&apos;s source code is released under the MIT licence, which governs your
        rights to the code itself. These terms govern the website, the team server and the service we provide. We may
        add paid plans later; we&apos;ll tell you before anything you use starts to cost money.
      </p>

      <h2>3. Your AI agent and other services</h2>
      <p>
        Nikxel works through services you connect and are responsible for: your AI command-line tool (Claude Code,
        Codex, OpenCode or Antigravity), Google, WhatsApp, your ERP and others. You must follow their terms. Any costs
        from those services, such as AI usage, are yours. Nikxel is not affiliated with or endorsed by those companies.
        Using WhatsApp Web through automation may break WhatsApp&apos;s terms and could get your number restricted; you
        use the WhatsApp features at your own risk.
      </p>

      <h2>4. Things Nikxel does for you</h2>
      <p>
        When you turn on features like WhatsApp auto-replies, automatic task filing, calendar scheduling or automations,
        Nikxel acts on your behalf. AI output can be wrong, incomplete or inappropriate. You are responsible for what is
        sent, scheduled or created from your accounts, so review settings carefully and check minutes, summaries and
        drafts before relying on them.
      </p>

      <h2>5. Recording and consent</h2>
      <p>
        Recording laws vary, and many places require everyone on a call to agree to be recorded. You must tell people and
        get any consent the law requires before recording calls, transcribing them or letting Nikxel reply to messages
        on your behalf.
      </p>

      <h2>6. Acceptable use</h2>
      <p>Don&apos;t use Nikxel to:</p>
      <ul>
        <li>break the law or anyone&apos;s rights, including privacy and recording laws;</li>
        <li>send spam or bulk unsolicited messages, or impersonate someone;</li>
        <li>harass, deceive or harm people;</li>
        <li>attack, overload or try to get unauthorised access to the team server or other people&apos;s data.</li>
      </ul>

      <h2>7. Teams</h2>
      <p>
        Organization owners and admins control who joins, what roles exist and who can see shared content. You own what
        you share, and you give your organization and us permission to store and show it to the people your organization
        allows, so the team features work. You can unshare or delete your shared content as described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>8. Your content</h2>
      <p>
        Your recordings, minutes, summaries and other content belong to you. We don&apos;t claim ownership of them and
        only handle them as described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>9. Changes, suspension and ending</h2>
      <p>
        We may change or stop parts of Nikxel. We may suspend access to the team server if you break these terms or put
        others at risk. You can stop using Nikxel at any time by uninstalling it and asking us to delete your account at{" "}
        <a href="mailto:hi@nikxel.ai">hi@nikxel.ai</a>.
      </p>

      <h2>10. No warranty</h2>
      <p>
        Nikxel is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, including
        that it will be accurate, uninterrupted or error-free, or fit for a particular purpose.
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the extent the law allows, we aren&apos;t liable for indirect, incidental or consequential losses, lost data,
        lost profits or messages sent from your accounts, and our total liability for any claim is limited to the amount
        you paid us in the 12 months before it (which, while Nikxel is free, is zero). Nothing in these terms limits
        rights you have under consumer law that can&apos;t be waived.
      </p>

      <h2>12. Changes to these terms</h2>
      <p>
        We may update these terms. We&apos;ll change the date above and, for significant changes, tell you by email or in
        the app. If you keep using Nikxel after that, you accept the new terms.
      </p>
    </Legal>
  );
}
