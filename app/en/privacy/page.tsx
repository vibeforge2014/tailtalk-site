import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TailTalk privacy policy and how your data is handled.",
};

export default function PrivacyPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell">
        <Link className="brand" href={sitePath("/en")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link className="textAction" href={sitePath("/en/support")}>
            Get support
          </Link>
          <Link className="langToggle" href={sitePath("/privacy")} hrefLang="zh-Hans" lang="zh-Hans">
            中文
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">PRIVACY</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 19, 2026</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>Our privacy principles</h2>
          <p>
            TailTalk is built on data minimization. The current version requires no account, uses no ad tracking, and
            never uploads your raw pet recordings to a server.
          </p>
        </section>
        <section>
          <h2>Information we handle</h2>
          <ul>
            <li>Pet profiles you create, such as nickname, species, and age.</li>
            <li>Behavior and scene descriptions, plus interaction notes you enter yourself.</li>
            <li>Analysis summaries, possible intents, interaction suggestions, follow-up reactions, and accuracy feedback.</li>
            <li>Local preferences needed for the app to work, such as onboarding state, favorites, and playback safety settings.</li>
          </ul>
        </section>
        <section>
          <h2>Recordings & the microphone</h2>
          <p>
            The microphone is used only after you actively start a recording. Owner speech uses on-device recognition
            where available. Successfully analyzed pet vocalizations are kept on device for replay and individual
            comparison. Recordings roll off after 90 days or 200 clips per pet unless favorited, and are never uploaded.
          </p>
        </section>
        <section>
          <h2>Local storage & deletion</h2>
          <p>
            Pet profiles, acoustic signatures, analyses, recordings, favorites, interaction records, and feedback are
            stored locally and never uploaded to TailTalk. Recordings and personal voices use system file protection and are
            included in your device backup (such as iCloud Backup, if it's on). You can delete
            related data in the app; uninstalling TailTalk also deletes its local data.
          </p>
        </section>
        <section>
          <h2>Purchases & payments</h2>
          <p>
            Subscriptions are not enabled in the current release. If in-app purchases are offered later, purchase state
            and payment will be handled by Apple StoreKit and the App Store. TailTalk will not read or store your full
            card or payment-account details.
          </p>
        </section>
        <section>
          <h2>Notifications</h2>
          <p>
            TailTalk requests notification permission and creates a local reminder only after you explicitly choose a
            reminder time. You can turn notifications off at any time in system settings.
          </p>
        </section>
        <section>
          <h2>Third-party sharing & tracking</h2>
          <p>
            The current version does not sell personal data, does not use data for cross-app ad tracking, and does not
            share pet profiles or interaction records with third-party analytics or ad services.
          </p>
        </section>
        <section>
          <h2>Future changes</h2>
          <p>
            If we introduce cloud models or account sync in the future, we will explain the purpose, retention period,
            and how to withdraw consent before any upload — and, where required, obtain your explicit consent again,
            while updating this policy.
          </p>
        </section>
        <section>
          <h2>Contact us</h2>
          <p>
            Questions about this privacy policy or your data? Email{" "}
            <EmailLink />.
          </p>
        </section>
      </article>
    </main>
  );
}
