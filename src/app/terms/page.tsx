import { PageShell } from "../v4/ui/PageShell";
import { pageMeta } from "../v4/pages/kit/seo";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms of Service for Awekn. The rules for using the app, your subscription, and our responsibilities to each other.",
  path: "/terms",
  homeCard: true,
});

export default function TermsOfService() {
  return (
    <PageShell closing={false}>

      <div className="legal-container">
        <a href="/" className="legal-back">&larr; Back to home</a>
        <h1 className="legal-title">Terms of Service</h1>
        <p className="legal-updated">Last updated: December 18, 2026</p>

        <div className="legal-content">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Awekn mobile application and awekn.com (together, the &ldquo;Service&rdquo;), operated by Venex Labs. By downloading, installing, or using the Service, you agree to these Terms. If you do not agree, do not use the Service.
          </p>

          <h2>1. Who Can Use Awekn</h2>
          <p>You must be at least 13 years old to use Awekn, and at least 18 (or the age of majority in your jurisdiction) to purchase a subscription. If you are between 13 and 18, you may use Awekn only with the involvement of a parent or guardian. The store age rating is set by Apple and Google based on the features Awekn offers (including the optional community, where users can share content and message each other). The age gate here is about legal capacity to enter a contract, not content suitability. Zeno, the training companion in Section 6A, is only for users aged 18 or over.</p>

          <h2>2. Your Account</h2>
          <p>You need an account to use Awekn. You are responsible for the accuracy of the information you provide, for keeping your password and sign-in credentials confidential, and for any activity under your account. Notify us at <a href="mailto:support@awekn.com">support@awekn.com</a> if you suspect unauthorized use.</p>
          <p><strong>Setup.</strong> After you create your account, a short setup asks for a username, which is required, for your name unless you signed in with Apple, and for your date of birth, body stats, training preferences, units and how you heard about Awekn, and then shows a short tour and the subscription screen, where you choose Free or Awekn Pro. You reach the rest of the app once setup is finished. Your progress through setup is saved to your account, so you continue from the same step on any device. Body stats are asked only after you give the health-data consent described in our <a href="/privacy">Privacy Policy</a>, and you can leave them empty. You agree that the information you give is accurate, in particular your date of birth, which we use to apply the age limits in Section 1.</p>
          <p><strong>Username policy.</strong> Your chosen username is unique across Awekn. When you delete your account, we retain a reserved record of the lowercased username so another user cannot claim it and impersonate you. If you later return and would like your old username back, email us and we will release it where possible.</p>

          <h2>3. Your Content, Your Data</h2>
          <p>You own the workout logs, body measurements, progress photos, notes, regimen entries, and every other piece of content you create in Awekn. We do not claim any ownership of your content. By using the cloud-sync feature you grant us a limited, non-exclusive license solely to store, transmit, display, and back up your content in order to operate the Service on your behalf. This license ends when you delete your content or your account.</p>
          <p><strong>Privacy, analytics and crash reports.</strong> How we collect and use personal data is explained in our <a href="/privacy">Privacy Policy</a>. In short: we use product analytics to improve Awekn, which you can turn off at any time in Settings, Privacy, Share usage analytics (in the European Economic Area, the United Kingdom and Switzerland it stays off unless you turn it on), and crash reports to keep the Service working. We never sell your personal data and never use it for advertising.</p>
          <p><strong>Apple Health and Health Connect.</strong> Connecting Apple Health or Health Connect is optional and controlled by you in your phone&rsquo;s settings. If you allow it, Awekn reads the types listed in the Privacy Policy and writes the workouts you finish (with the route and distance of runs and rides you record, and on iOS their active energy) back to Apple Health or Health Connect. Health data is used only to provide the features you turned on; it is never used for advertising or marketing and never sold. Data that other apps or devices put into Apple Health or Health Connect is shown as they provide it, and we are not responsible for its accuracy. Turning off access or deleting data in Apple Health or Health Connect is governed by Apple&rsquo;s or Google&rsquo;s settings; data Awekn already saved to your account stays until you delete it or your account.</p>

          <h2>3A. Community, Public Profiles, and Shared Content</h2>
          <p>Awekn includes an optional community where you can follow other athletes, share workouts, cardio activities, photos, and text posts, compare weekly cardio totals on the cardio board, comment, react, copy another athlete&rsquo;s public routine, and send direct messages. Nothing is shared automatically: a workout, photo, or note only becomes visible to others when you explicitly publish it, and you choose the audience of every post (everyone, your followers, or only you). You can make your account private (followers must be approved), hide it from discovery and suggestions, decide who may message you, and turn the community tab off entirely in Settings.</p>
          <p><strong>Public profile.</strong> When you use the community, your username, display name, avatar, bio, follower and following counts, the number of workouts you have shared, and (if you keep the setting on) the names and structure of your current training programs are visible to other signed-in users. Your private training history, body measurements, nutrition logs, and progress photos are never visible to anyone; only the snapshot you choose to publish is.</p>
          <p><strong>License to shared content.</strong> You keep ownership of everything you publish. So that the community can work, you grant us and the users you share with a worldwide, non-exclusive, royalty-free license to host, store, reproduce, display, and distribute your shared content within the Service, and you grant other users the right to view it and to copy any routine you have chosen to share. This license ends when you delete the content or your account, except for copies of a routine that other users have already saved into their own account.</p>
          <p id="community-rules"><strong>Community rules.</strong> You must be at least 16 to use the community. You agree not to post content that is unlawful, hateful, harassing, threatening, sexually explicit, violent, self-harm related, spam, or that impersonates another person, and not to share another person&rsquo;s photos or private information without their permission. There is no tolerance for objectionable content or abusive users. Text is checked by automated rules on our own servers when it is published or edited. Photos are not checked for what they show before they appear, so please report any that break these rules. You can report content and block people in the app. We review reports and act on them within 24 hours by removing content and, where warranted, ejecting the user. Blocking someone hides you from each other completely, including messages. We may remove content, restrict features, or terminate accounts that break these rules, with or without notice.</p>
          <p><strong>Direct messages.</strong> Messages are private between the two participants and are not encrypted end to end. We do not read them except to investigate a report or as required by law. Message previews may appear in push notifications on the recipient&rsquo;s device unless they turn previews off. The sender can see when you have read a message.</p>
          <p><strong>Members under 18.</strong> You must be at least 16 to join the community. Members aged 16 and 17 automatically have a private account, are not shown in discovery or suggestions, cannot receive direct messages, and cannot change those settings until they turn 18.</p>
          <p><strong>Rate limits and integrity.</strong> To keep the community usable we apply fair-use limits on follows, posts, comments, reactions, messages, and reports, and we may remove fake accounts, scripted activity, or implausible workout or cardio data from leaderboards and the cardio board.</p>
          <p><strong>Live location link.</strong> During a recording you can send a link that shows where you are until you finish (at most 12 hours). Anyone who has the link can open it, so send it only to people you trust, and turn it off in the app if it reaches someone it should not. Do not use the link, or try to guess or collect other people&rsquo;s links, to track anyone.</p>

          <h2>4. Awekn Pro Subscription</h2>
          <p>Awekn Pro is an optional recurring subscription. It unlocks the Pro features listed on the purchase screen at the time you buy. Logging your training, food, body and cardio, your recent history, cloud sync, the community, one Zeno report every 4 weeks (Section 6A) and a full JSON export of your data once every 30 days stay free without a subscription. On iOS, the subscription is sold through the Apple App Store and billed to your Apple ID. On Android, the subscription is sold through the Google Play Store and billed to your Google account (Google Play Billing).</p>
          <ul>
            <li><strong>Auto-renewal.</strong> Unless you cancel at least 24 hours before the end of the current period, your subscription automatically renews at the then-current price for the same duration (monthly or annual). Payment is charged to your Apple ID or Google account at purchase confirmation and again at each renewal.</li>
            <li><strong>Pricing.</strong> The exact price, period, and currency are shown to you on the purchase screen in your local currency, set by Apple (iOS) or Google (Android) for your store country. We do not control regional pricing conversion; each store determines its own rates.</li>
            <li><strong>Manage or cancel.</strong>
              <ul>
                <li>iOS: iPhone Settings, your Apple ID, Subscriptions.</li>
                <li>Android: Google Play app, profile icon, Payments &amp; subscriptions, Subscriptions, Awekn, Manage.</li>
              </ul>
              Cancelling stops the next renewal. You keep Pro access through the end of the paid period you already started.
            </li>
            <li><strong>Grace period on failed renewal.</strong> On iOS, Apple retries the payment for up to 16 days. On Android, Google Play retries for up to 30 days. During this billing-retry grace period you retain Pro access.</li>
            <li><strong>Restoring purchases.</strong> If you reinstall Awekn or switch devices within the same store, tap &ldquo;Restore Purchases&rdquo; on the paywall to re-link the subscription to your Apple ID (iOS) or Google account (Android). Subscriptions do not transfer between iOS and Android; a purchase on one platform does not unlock the other.</li>
            <li><strong>Refunds.</strong> Refund requests are normally handled by the respective store. Awekn does not process refunds directly in the ordinary course.
              <ul>
                <li>iOS: request a refund at reportaproblem.apple.com.</li>
                <li>Android: request a refund at play.google.com/store/account/subscriptions, or via the Google Play app. Google Play typically auto-approves refunds within 48 hours of purchase; outside that window Google handles refunds case-by-case.</li>
              </ul>
              If a refund is issued, we are notified server-side and revoke Pro access immediately.
              <br /><br />
              <strong>Exception: Service wind-down in your market.</strong> If we ever withdraw Awekn from the App Store or Google Play in your country, and the store declines to refund the unused portion of your current paid period, we will process a pro-rated refund outside the store on request for subscribers located in the European Economic Area, the United Kingdom, and Switzerland. To claim, email <a href="mailto:support@awekn.com">support@awekn.com</a> within 60 days of the wind-down notice with your store receipt. We commit to this outside any obligation imposed by the App Store, Google Play, or applicable law, because we recognise that App Store removal does not normally trigger a refund and we do not want users in those jurisdictions to lose paid time through circumstances outside their control.
            </li>
          </ul>

          <h2>5. Acceptable Use</h2>
          <p>You agree not to: (a) attempt to reverse-engineer, decompile, or extract source from the app beyond what applicable law allows, (b) probe, scan, or test the vulnerability of any system or network, (c) access or use the Service to build a competing product, scrape content, or train machine-learning models, (d) impersonate another person, misrepresent your identity, or interfere with another user&rsquo;s enjoyment of the Service, (e) upload unlawful, infringing, harassing, or otherwise objectionable content (see Section 3A for the community rules), (f) bypass usage limits, entitlement checks, or safety features, (g) use the Service to violate any applicable law or regulation, or (h) use Zeno against Section 6A. We may suspend or terminate accounts that breach this section.</p>

          <h2>6. Health and Fitness Disclaimer</h2>
          <p>Awekn is a fitness tracking tool, not a medical device, diagnostic aid, or substitute for professional advice. Exercise involves risk of injury. Consult a qualified healthcare professional before starting any new training, nutrition, or supplementation regimen, especially if you have a medical condition or take medication. You use Awekn at your own risk. We are not liable for injury, illness, or adverse outcomes that may occur during or as a result of activity you log in the app.</p>

          <h2>6A. Zeno, your training companion</h2>
          <p>Zeno is an optional training companion inside Awekn, and it is AI. It uses an AI model from our provider, Anthropic, to write its replies. It is not a person, and no human writes or checks a reply before you see it.</p>
          <p><strong>Who can use it.</strong> Chatting with Zeno is part of Awekn Pro, within a monthly allowance; without a subscription you get one Zeno report on your own logs every 4 weeks. The first report opens 4 weeks after you join, and each one stays open for 7 days. Zeno is only for people aged 18 or over. We may pause Zeno on an account if its date of birth or a message says the user is under 18, or if we see unusual activity. You can ask us to review a pause in Settings, Help and feedback.</p>
          <p><strong>Zeno can be wrong.</strong> Zeno's replies, including numbers, food values and explanations, can be false, incomplete, misleading or out of date. Check anything important before you rely on it. Zeno is not a doctor, dietitian, physiotherapist or therapist. It does not diagnose or treat any condition and does not give advice about medicines or doses. Section 6 applies to everything Zeno says. If you have chest pain, faint, or have other serious symptoms, stop training and get medical help. Do not wait for Zeno.</p>
          <p><strong>You stay in charge.</strong> Zeno can log, edit and remove entries in your own account and propose changes to your plan and goals. A change you ask for in so many words is made at once and can be undone for a limited time where the app shows Undo; other changes wait for your tap. Check what Zeno logs or changes. Zeno cannot act on your account, subscription, consents, privacy settings, community posts or messages.</p>
          <p><strong>Using Zeno fairly.</strong> Use Zeno for your own training, nutrition and recovery. Do not use it to write programmes for other people as a service, to get content that has nothing to do with fitness, to try to make it ignore its safety rules or reveal its instructions, to send it other people's personal data, or to break the law or our AI provider's usage policy. Daily and monthly limits keep Zeno fair; they are shown in the app, and we tell you in the app before we lower them.</p>
          <p><strong>Availability.</strong> Zeno may be slower, lighter or paused at times, for example when our provider is down or a limit is reached. Logging by hand always works. We may change or withdraw Zeno as Section 10 describes.</p>
          <p><strong>Your data.</strong> Zeno runs only after you agree to it in the app. The Privacy Policy (Section 3A) explains what is sent, to whom and for how long, and how to turn Zeno off; turning it off erases your Zeno history. Zeno's replies are for your personal use.</p>
          <p><strong>Reports.</strong> You can report a reply from inside the chat. We use reports to fix Zeno and read a reported reply only to handle your report.</p>

          <h2>7. Regimen Tracking. User-Provided Content Only</h2>
          <p>Awekn includes a private regimen tracker where you can record supplements, medications, or other items you choose to track. All entries are free text that you type yourself. Awekn does not provide, recommend, or validate any substance. We do not promote, supply, or endorse any controlled substance, prescription medication, or performance-enhancing drug. Regimen is only available to users aged 18 or over; the app checks the date of birth on your profile. Your regimen entries are private to your account and are never shared with any third party. Zeno does not read your Regimen entries, and they are never sent to our AI provider.</p>

          <h2>8. Intellectual Property</h2>
          <p>The Awekn name, logo, app design, and source code are owned by Venex Labs and protected by applicable intellectual-property laws. We grant you a limited, personal, non-transferable, non-exclusive, revocable license to use the Service for your own personal, non-commercial purposes. Nothing in these Terms transfers any intellectual-property right to you beyond that license.</p>

          <h2>9. Feedback</h2>
          <p>If you send us feedback or suggestions about the Service, we may use them without restriction or obligation to you.</p>

          <h2>10. Availability, Changes, and Service Wind-Down</h2>
          <p>We strive to keep the Service available and working well, but we do not guarantee uninterrupted or error-free operation. We may modify or discontinue features with notice. We may update these Terms from time to time. Material changes will be notified in the app or by email, and continued use of the Service after changes become effective constitutes acceptance.</p>
          <p><strong>If we ever wind down the Service in your market</strong>, whether globally or only in a specific country, the following commitments apply:</p>
          <ul>
            <li><strong>30-day notice</strong> via in-app banner and email before the planned shutdown date.</li>
            <li><strong>Data export remains available</strong> for the full notice window and for at least 90 days after the Service ends. If the app itself is no longer reachable, email <a href="mailto:support@awekn.com">support@awekn.com</a> and we will send you a JSON archive of your account. Section 4 lists the supplementary EU/UK/Swiss pro-rated refund commitment.</li>
            <li><strong>No silent transfer.</strong> If Awekn is acquired or merged, we will tell you before any user data moves, and you will have at least 30 days to delete your account first. Any successor will be required to honour the protections described in our Privacy Policy or stronger ones.</li>
            <li><strong>Final deletion.</strong> 12 months after a permanent shutdown, all remaining user data is deleted from our systems and from our subprocessors, subject only to anonymized subscription records required by tax law.</li>
          </ul>

          <h2>11. Termination</h2>
          <p>You may terminate your account at any time from Settings, Account, Delete account. Account deletion permanently removes your profile, workout history, body logs, progress photos, regimen entries, and all other account-scoped data from our servers and from our S3 storage. We may suspend or terminate your access if you violate these Terms or use the Service in a way that risks harm to us or to other users. Upon termination, the license granted to you ends. Sections 3, 6, 6A, 7, 8, 12, 13, 14, and 15 survive. Note that deleting your Awekn account does not cancel your App Store or Google Play subscription; you must cancel that separately in the respective store&rsquo;s subscription management.</p>

          <h2>12. Disclaimer of Warranties</h2>
          <p>The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis. To the maximum extent permitted by law, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, non-infringement, and any warranty arising out of course of dealing or usage of trade. We do not warrant that the Service will meet your requirements, be error-free, or that any data will be preserved against loss.</p>

          <h2>13. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, in no event will Venex Labs, its officers, employees, agents, or affiliates be liable for any indirect, incidental, special, consequential, punitive, or exemplary damages, including loss of profits, loss of data, loss of use, or business interruption, arising out of or related to the Service. Our total aggregate liability to you for any claim arising out of or related to the Service will not exceed the greater of (a) the amount you paid Awekn in the twelve months before the event giving rise to the claim, or (b) ten US dollars. Some jurisdictions do not allow these limits. In those jurisdictions our liability is limited to the smallest extent allowed.</p>

          <h2>14. Indemnification</h2>
          <p>You agree to indemnify and hold Venex Labs harmless against any claim, demand, loss, liability, or expense (including reasonable legal fees) arising from (a) your violation of these Terms, (b) your misuse of the Service, or (c) content you upload.</p>

          <h2>15. Governing Law and Dispute Resolution</h2>
          <p>These Terms are governed by the laws of India, without regard to conflict-of-laws principles. Subject to any mandatory consumer-protection law in your country of residence, you and Venex Labs agree that any dispute arising out of or related to these Terms or the Service will be brought exclusively in the competent courts of Bengaluru, Karnataka, India. Nothing in this section prevents either party from seeking urgent injunctive relief in any court of competent jurisdiction.</p>

          <h2>16. Platform Additional Terms</h2>
          <p>If you access Awekn through the <strong>Apple App Store</strong>, Apple&rsquo;s standard End-User License Agreement (<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">available here</a>) additionally applies. In case of conflict between Apple&rsquo;s EULA and these Terms, Apple&rsquo;s EULA prevails only as to the app binary itself. These Terms govern the rest of the Service.</p>
          <p>If you access Awekn through the <strong>Google Play Store</strong>, the Google Play Terms of Service (<a href="https://play.google.com/intl/en_us/about/play-terms/" target="_blank" rel="noopener noreferrer">available here</a>) and Google&rsquo;s Billing policies additionally apply to your purchases. In case of conflict, Google&rsquo;s terms govern only the store-facing aspects of your purchase. These Terms govern the rest of the Service.</p>

          <h2>17. Contact</h2>
          <p>For any question about these Terms, contact us at <a href="mailto:support@awekn.com">support@awekn.com</a>. The operator of the Service is Venex Labs.</p>
        </div>
      </div>

    </PageShell>
  );
}
