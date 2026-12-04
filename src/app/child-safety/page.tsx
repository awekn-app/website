import type { Metadata } from "next";

// Google Play asks every social app for a public Child Safety Standards page: this is it. The words follow the app:
// the report reasons (lib/social/reportReasons.ts, "Child safety"), the community age rules (Terms section 4) and
// docs/MODERATION_RUNBOOK.md sections 2 and 6 (child safety looked at within 1 hour; take down, ban, preserve, report).
const CHILD_SAFETY_EMAIL = "support@awekn.com";

export const metadata: Metadata = {
  title: "Child Safety Standards . awekn",
  description: "Awekn's standards against child sexual abuse and exploitation: who can use Awekn, how to report, and what we do.",
  alternates: { canonical: "https://awekn.com/child-safety" },
};

export default function ChildSafety() {
  return (
    <div className="legal-page">
      <nav className="nav">
        <a href="/" className="nav-logo">awekn</a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="https://app.awekn.com/sign-in">Log in</a>
        </div>
      </nav>

      <div className="legal-container">
        <a href="/" className="legal-back">&larr; Back to home</a>
        <h1 className="legal-title">Child Safety Standards</h1>
        <p className="legal-updated">Last updated: December 4, 2026</p>

        <div className="legal-content">
          <p>
            Awekn has zero tolerance for child sexual abuse and exploitation (CSAE). This includes child sexual abuse material (CSAM), grooming, sexualising a minor in any way, sextortion, and any attempt to contact a minor for sexual purposes. Anyone who does any of this on Awekn is removed for good, and we report them to the authorities. These standards apply to everything people can share or send on Awekn: profiles, posts, comments, photos, direct messages and groups.
          </p>

          <h2>1. Who Can Use Awekn</h2>
          <p>Awekn is for people aged 13 and over. We do not knowingly allow anyone under 13 to use it, and if we learn that a child under 13 has an account, we delete it.</p>
          <p>The community (profiles, posts, comments, messages and groups) is for people aged 16 and over. Someone younger can use the rest of the app, such as logging workouts and food, but has no public presence and cannot message anyone.</p>
          <p>Members aged 16 and 17 have extra protections that they cannot turn off until they turn 18:</p>
          <ul>
            <li>their account is always private;</li>
            <li>they are not shown in discovery or suggestions;</li>
            <li>they cannot receive direct messages.</li>
          </ul>
          <p>A date of birth is set once and cannot be changed to get around these rules. Our AI coach and the substances log are for adults (18 and over) only.</p>

          <h2>2. How to Report</h2>
          <p><strong>In the app.</strong> Every post, comment, profile, message and group in Awekn has Report. Choose <strong>Child safety</strong> as the reason.</p>
          <p><strong>By email.</strong> Write to <a href={`mailto:${CHILD_SAFETY_EMAIL}`}>{CHILD_SAFETY_EMAIL}</a> with &ldquo;Child safety&rdquo; in the subject. Tell us the username and where you saw it. Please do not attach, forward or screenshot sexual images of a minor, even to report them; describe where they are and we will find them.</p>
          <p><strong>If a child is in immediate danger</strong>, contact your local emergency services first. You can also report directly to the National Center for Missing and Exploited Children (NCMEC) at <a href="https://report.cybertip.org" target="_blank" rel="noopener noreferrer">report.cybertip.org</a>, or in India at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>.</p>

          <h2>3. What We Do With a Report</h2>
          <p>A child safety report goes to the front of the queue and alerts us at once. A person looks at it within one hour. When a report shows abuse or exploitation of a minor, we:</p>
          <ul>
            <li>remove the content at once;</li>
            <li>ban the account;</li>
            <li>preserve the evidence securely, for as long as the law requires, even if the account is deleted;</li>
            <li>report child sexual abuse material to NCMEC through its CyberTipline, and report to the police and other authorities where the law requires it.</li>
          </ul>
          <p>We do not warn the reported account before we act. If a minor tells us an adult has contacted them in an unwanted way, we treat it as a priority, suspend or ban the adult, and check their other conversations.</p>

          <h2>4. Working With Authorities</h2>
          <p>We cooperate with law enforcement investigating child sexual abuse or exploitation. We respond to valid legal requests, and we preserve the account data and evidence they need. We comply with the child safety laws that apply to us, including the duty to report child sexual abuse material.</p>

          <h2>5. How We Prevent It</h2>
          <p>Besides the age rules above: a block on Awekn is total, in both directions, across feeds, comments, messages, groups and search. New accounts have tighter limits on posting, following and messaging. Our community rules forbid sexually explicit content, and breaking them leads to removal and, where warranted, a ban.</p>

          <h2>6. Child Safety Contact</h2>
          <p>Our child safety contact is Areeb Abdul Ghani, founder of Venex Labs, the company that operates Awekn. You can reach him at <a href={`mailto:${CHILD_SAFETY_EMAIL}`}>{CHILD_SAFETY_EMAIL}</a>. He is responsible for these standards and for how child safety reports are handled.</p>
          <p>See also our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</p>
        </div>
      </div>

      <footer className="legal-footer">
        <p>&copy; {new Date().getFullYear()} awekn by Venex Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}
