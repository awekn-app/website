import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete Your Account . awekn",
  description: "How to delete your awekn account and associated data.",
};

export default function DeleteAccount() {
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
        <h1 className="legal-title">Delete Your Account</h1>
        <p className="legal-updated">Last updated: November 26, 2026</p>

        <div className="legal-content">
          <h2>How to Delete Your awekn Account</h2>
          <p>
            You can delete your awekn account and all associated data directly from within the app. This removes your data from both your device and our cloud servers. The deletion is permanent and cannot be undone.
          </p>

          <h2>Option 1: Delete from the App (recommended)</h2>
          <ol>
            <li>Open the awekn app on your phone</li>
            <li>On <strong>Home</strong>, tap the <strong>Settings</strong> gear at the top right</li>
            <li>Tap your name at the top to open <strong>Account</strong></li>
            <li>Scroll to the bottom and tap <strong>Delete account</strong></li>
            <li>Confirm the deletion when prompted</li>
          </ol>
          <p>
            Your account and all data will be deleted immediately.
          </p>

          <h2>Option 2: Request Deletion by Email</h2>
          <p>
            If you cannot access the app, send an email to{" "}
            <a href="mailto:support@awekn.com?subject=Account%20Deletion%20Request">support@awekn.com</a>{" "}
            with the subject line &quot;Account Deletion Request&quot; and include the email address associated with your awekn account. We will process your request within 7 business days.
          </p>

          <h2>What Data Gets Deleted</h2>
          <p>Deleting your account permanently removes all of the following:</p>
          <ul>
            <li>Your profile (email, name, date of birth, height, training preferences)</li>
            <li>All workout sessions, exercises, sets, reps, weights, and RPE records</li>
            <li>All personal records (PRs)</li>
            <li>All body weight logs and body measurements</li>
            <li>All cardio logs</li>
            <li>All progress pictures (removed from both local storage and our AWS S3 bucket)</li>
            <li>All notes you have written</li>
            <li>All calorie and food tracking logs</li>
            <li>All powerlifting data (maxes, meets, attempts, readiness logs, lift setup profiles)</li>
            <li>All cardio routes and GPS tracks, and any planned routes</li>
            <li>All Regimen entries (compounds, doses, schedules and injection sites) and supplement logs</li>
            <li>Everything in the community: your posts and their photos, comments, reactions, follows in both directions, direct messages and group messages you sent, group memberships, blocks, mutes and notifications</li>
            <li>All of Zeno, the AI coach: your chats, their summaries, what Zeno remembers, replies you reported, and your Zeno settings</li>
            <li>Your help and feedback requests, our replies and any screenshots you attached</li>
            <li>Your consent records and your app settings</li>
            <li>Your authentication credentials</li>
          </ul>

          <h2>What Data Is Kept</h2>
          <p>A few records are kept after deletion, each for a stated reason and time:</p>
          <ul>
            <li><strong>Reports you filed</strong> about other users&rsquo; content are kept without your identity or the words you wrote (only the reported item and the reason) as a moderation record, and are deleted two years after they were filed.</li>
            <li><strong>Routines other people copied</strong> from your public profile before you deleted your account stay in their accounts as their own data.</li>
            <li><strong>Subscription records</strong>: a minimal record of each subscription event (event id, product, timestamps), which does not identify you, for up to 7 years where tax and audit law requires it.</li>
            <li><strong>Your username</strong> is reserved so no one else can take it and impersonate you. Email us if you return and want it back.</li>
            <li><strong>Encrypted backups</strong>: deleted data can remain in our encrypted database backups for up to 30 days until they are replaced. It is never used from there, and if we ever restore a backup we delete it again before the service reopens.</li>
            <li><strong>Anonymous, aggregated statistics</strong> (for example, how many people installed the app) that cannot be linked back to you.</li>
          </ul>
          <p>
            Everything else that identifies you is removed. Our{" "}
            <a href="/privacy">Privacy Policy</a> (Section 7) explains each retention period.
          </p>

          <h2>Canceling Your Subscription</h2>
          <p>
            If you have an active subscription, cancel it through your app store before deleting your account:
          </p>
          <ul>
            <li><strong>Google Play</strong>: Play Store app &rarr; your profile icon &rarr; Payments &amp; subscriptions &rarr; Subscriptions &rarr; awekn &rarr; Cancel</li>
            <li><strong>App Store</strong>: Settings app &rarr; your name &rarr; Subscriptions &rarr; awekn &rarr; Cancel</li>
          </ul>
          <p>
            Deleting the awekn account does not automatically cancel subscriptions purchased through the app store.
          </p>

          <h2>Timeline</h2>
          <p>
            In-app deletion is <strong>immediate</strong>. Email-based requests are processed within <strong>7 business days</strong>.
          </p>

          <h2>Questions</h2>
          <p>
            For questions about account deletion or data privacy, contact us at{" "}
            <a href="mailto:support@awekn.com">support@awekn.com</a>.
          </p>
        </div>
      </div>

      <footer className="legal-footer">
        <p>&copy; {new Date().getFullYear()} awekn. All rights reserved.</p>
      </footer>
    </div>
  );
}
