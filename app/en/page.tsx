import Link from "next/link";
import { sitePath } from "@/lib/site-path";

const principles = [
  {
    number: "01",
    title: "Probability, not assertion",
    body: "Results are expressed as emotional lean, possible intent, and a match score — we never dress up pet behavior as a definitive word-for-word translation.",
  },
  {
    number: "02",
    title: "Observation, not diagnosis",
    body: "Health-related content is limited to recording and vet-visit notes. TailTalk makes no diagnosis and never replaces a licensed veterinarian.",
  },
  {
    number: "03",
    title: "Feedback that fits the individual",
    body: "Log real reactions and accuracy after each interaction. Continuous cues gradually build a behavioral profile unique to your pet.",
  },
];

const features = [
  {
    icon: "🎙️",
    title: "Two-way interaction",
    body: "Turn what you want to say into a gentle, low-stakes short sound. Or record your pet to get emotional lean, possible intent, the reasoning, and an interaction tip.",
  },
  {
    icon: "🧠",
    title: "Individual learning",
    body: "Using on-device acoustic signatures (pitch, spectrum, MFCC) plus your feedback, TailTalk builds a behavioral profile unique to this pet — the more you use it, the closer it fits.",
  },
  {
    icon: "🐾",
    title: "Voice library",
    body: "Real recorded sounds, CC0-licensed, with transparent sourcing and risk-tiered safe playback: a single fragment, at most 3 seconds, no pitch or speed changes.",
  },
];

export default function EnHome() {
  return (
    <main>
      <nav className="nav shell" aria-label="Primary">
        <Link className="brand" href={sitePath("/en")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link href={sitePath("/en/privacy")}>Privacy</Link>
          <Link href={sitePath("/en/support")}>Support</Link>
          <Link className="langToggle" href={sitePath("/")} hrefLang="zh-Hans" lang="zh-Hans">
            中文
          </Link>
        </div>
      </nav>

      <section className="hero shell">
        <div className="eyebrow">PET EMOTION & BEHAVIOR</div>
        <h1>
          Understand how
          <br />
          they feel, more carefully
        </h1>
        <p className="heroCopy">
          TailTalk combines your pet&apos;s sounds, behavior, and scene cues to offer
          probabilistic emotion recognition, possible intents, and low-stakes
          interaction suggestions.
        </p>
        <div className="heroActions">
          <Link className="primaryAction" href={sitePath("/en/support")}>
            Contact us
          </Link>
          <Link className="textAction" href={sitePath("/en/privacy")}>
            How data is handled <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="petCard" aria-label="TailTalk analysis example">
          <div className="petCardTop">
            <span>DouDou&apos;s emotional cues</span>
            <span className="confidence">Match 78%</span>
          </div>
          <div className="emotion">Seeking interaction</div>
          <p>May want attention, or be inviting you to play together.</p>
          <div className="suggestion">
            <span>Interaction tip</span>
            Crouch down first and keep a soft tone, then watch whether it approaches on its own.
          </div>
          <small>AI analysis · a probability call, not a word-for-word translation</small>
        </div>
      </section>

      <section className="features shell" aria-labelledby="features-title">
        <div className="sectionIntro">
          <span>Core capabilities</span>
          <h2 id="features-title">Three things that connect every interaction</h2>
        </div>
        <div className="featureGrid">
          {features.map((item) => (
            <article key={item.title}>
              <span className="featureIcon" aria-hidden="true">
                {item.icon}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="principles shell" aria-labelledby="principles-title">
        <div className="sectionIntro">
          <span>Our principles</span>
          <h2 id="principles-title">Playful, and honest enough</h2>
        </div>
        <div className="principleGrid">
          {principles.map((item) => (
            <article key={item.number}>
              <span className="number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="plus shell">
        <div className="sectionIntro">
          <span>TailTalk Plus</span>
          <h2>Start free, unlock more when you need it</h2>
        </div>
        <div className="plusGrid">
          <article>
            <span className="plusTier">Free</span>
            <p>
              5 two-way interactions per month, with core individual learning fully free. Recordings you haven&apos;t
              favorited roll off after 90 days or 200 clips per pet.
            </p>
          </article>
          <article>
            <span className="plusTier">Plus</span>
            <p>
              Unlimited two-way interaction, the full voice library, multi-pet individual learning, and 7 / 30-day
              trends with on-device AI weekly reports. Payments are handled securely by Apple StoreKit.
            </p>
          </article>
        </div>
      </section>

      <section className="trust shell">
        <div>
          <span className="pill">Privacy first</span>
          <h2>This version keeps data on your device</h2>
        </div>
        <p>
          Raw recordings are never uploaded. Pet profiles, analysis summaries, and interaction feedback stay local on
          your device. Purchases and subscriptions are handled by Apple StoreKit — TailTalk never stores your full
          payment details.
        </p>
      </section>

      <footer className="footer shell">
        <div>
          <strong>TailTalk</strong>
          <p>Pet emotion recognition & interaction log</p>
        </div>
        <div className="footerLinks">
          <Link href={sitePath("/en/privacy")}>Privacy</Link>
          <Link href={sitePath("/en/terms")}>Terms</Link>
          <Link href={sitePath("/en/support")}>Support</Link>
          <Link className="langToggle" href={sitePath("/")} hrefLang="zh-Hans" lang="zh-Hans">
            中文
          </Link>
        </div>
        <p className="copyright">© 2026 TailTalk</p>
      </footer>
    </main>
  );
}
