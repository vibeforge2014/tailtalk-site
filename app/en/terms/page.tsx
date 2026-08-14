import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "TailTalk terms of use and subscription terms.",
};

export default function TermsPage() {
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
          <Link className="langToggle" href={sitePath("/terms")} hrefLang="zh-Hans" lang="zh-Hans">
            中文
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">TERMS</span>
          <h1>Terms of Use</h1>
          <p>Last updated: August 11, 2026</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>Nature of the service</h2>
          <p>
            TailTalk provides probabilistic emotion recognition, possible intents, supporting reasoning, and
            interaction suggestions based on your pet&apos;s sounds, behavior, the scene, and historical feedback.
            Results may be inaccurate and do not constitute a definitive translation of pet language.
          </p>
        </section>
        <section>
          <h2>Health disclaimer</h2>
          <p>
            TailTalk does not provide veterinary diagnosis, treatment, or emergency medical care. Health-related notes
            are meant only to help you record and observe, and cannot replace the examination or opinion of a licensed
            veterinarian.
          </p>
        </section>
        <section>
          <h2>Current features & future purchases</h2>
          <p>
            Subscriptions are not enabled in the current release, and the app&apos;s local features are fully open. If
            TailTalk Plus or another in-app purchase is offered later, prices, trials, renewal, and cancellation terms
            will be shown on the purchase screen and in the App Store, with payments handled by Apple StoreKit.
          </p>
        </section>
        <section>
          <h2>Acceptable use</h2>
          <p>
            You agree not to abuse, disrupt, reverse-engineer, or use this service for any unlawful purpose. We may
            adjust or discontinue certain features to maintain security, stability, and compliance.
          </p>
        </section>
        <section>
          <h2>Apple Standard License Agreement</h2>
          <p>
            In addition to these terms, your license to use the app is also governed by the{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Apple Standard End User License Agreement
            </a>
            .
          </p>
        </section>
        <section>
          <h2>Contact us</h2>
          <p>
            Questions about these terms? Email{" "}
            <EmailLink />.
          </p>
        </section>
      </article>
    </main>
  );
}
