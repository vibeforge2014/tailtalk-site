import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Support",
  description: "TailTalk help and how to reach support.",
};

export default function SupportPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell">
        <Link className="brand" href={sitePath("/en")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link className="textAction" href={sitePath("/en/privacy")}>
            Privacy
          </Link>
          <Link className="langToggle" href={sitePath("/support")} hrefLang="zh-Hans" lang="zh-Hans">
            中文
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">SUPPORT</span>
          <h1>We&apos;re here to help</h1>
          <p>Run into an issue with TailTalk, or want to share feedback? We&apos;d love to hear from you.</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>FAQ</h2>
          <p>
            TailTalk offers probabilistic pet emotion recognition, possible intents, and interaction suggestions. It is
            not a word-for-word translation of pet language, and it cannot make medical diagnoses.
          </p>
        </section>
        <section>
          <h2>Recording won&apos;t start</h2>
          <p>
            Check TailTalk&apos;s microphone permission under iPhone Settings. You can also use a sample clip during the
            analysis flow to experience the full feature.
          </p>
        </section>
        <section>
          <h2>Do features require a subscription?</h2>
          <p>
            No subscription is enabled in the current release. Continuous conversations, the voice library, individual
            learning, trends, and other on-device features are available without a purchase.
          </p>
        </section>
        <section>
          <h2>Health & unusual behavior</h2>
          <p>
            If your pet shows persistent, worsening, or urgent symptoms, contact a local licensed veterinarian or an
            emergency animal hospital right away. TailTalk can only help you record observation cues.
          </p>
        </section>
        <div className="supportCard">
          <h2>Contact support</h2>
          <p>
            Please include your device model, iOS version, the steps where the issue occurs, and any screenshots that do
            not contain sensitive information.
          </p>
          <EmailLink />
        </div>
      </article>
    </main>
  );
}
