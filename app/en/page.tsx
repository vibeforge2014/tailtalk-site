import Link from "next/link";
import { sitePath } from "@/lib/site-path";

const testFlightUrl = "https://testflight.apple.com/join/W2Fsn6Fz";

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
    icon: "💬",
    title: "Continuous conversation",
    body: "Express what you want to say, play one safe short sound, listen for a response, and choose the next step from context — up to 3 turns per session.",
  },
  {
    icon: "🎙️",
    title: "Understand vocalizations",
    body: "Record 3–15 seconds of a cat or dog vocalization, add the scene, and get emotional lean, possible intent, match score, reasoning, and an action tip.",
  },
  {
    icon: "🧠",
    title: "Individual learning",
    body: "Individual comparison starts after 5 qualified recordings. With 10 recordings across at least 3 days, TailTalk adds 7 / 30-day trends and an on-device weekly report.",
  },
  {
    icon: "🐾",
    title: "Voice library",
    body: "A curated library of real cat and dog recordings with traceable sources and licenses. Automatic interactions use only low-stimulation clips, one at a time, for at most 3 seconds.",
  },
];

const screenshots = [
  { src: "/screenshots/en/conversation-home.png", alt: "TailTalk conversation home" },
  { src: "/screenshots/en/guided-conversation.png", alt: "TailTalk guided conversation" },
  { src: "/screenshots/en/pet-sound-insights.png", alt: "TailTalk pet sound insights" },
  { src: "/screenshots/en/private-pet-profile.png", alt: "TailTalk private pet profile" },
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
          <a className="primaryAction" href={testFlightUrl} target="_blank" rel="noreferrer">
            Download on TestFlight <span aria-hidden="true">↗</span>
          </a>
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

      <section className="screenshots shell" aria-labelledby="screenshots-title">
        <div className="sectionIntro">
          <span>Inside the app</span>
          <h2 id="screenshots-title">Start with a phrase, then follow the interaction with context</h2>
        </div>
        <p className="screenshotsCopy">
          Speak or type a phrase and TailTalk interprets the interaction goal on device, then matches a real cat or dog recording. You can also record your pet and add context to explore possible emotions, intent, and practical next steps.
        </p>
        <div className="screenshotRail" aria-label="TailTalk app screenshots">
          {screenshots.map((screenshot) => (
            <figure key={screenshot.src}>
              <img src={sitePath(screenshot.src)} alt={screenshot.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="features shell" aria-labelledby="features-title">
        <div className="sectionIntro">
          <span>Core capabilities</span>
          <h2 id="features-title">From expression and response to individual understanding</h2>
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
              5 two-way interactions per month, with core individual learning fully free. Analyzed recordings stay on
              device; each pet keeps 90 days or 200 clips, favorites until you delete them.
            </p>
          </article>
          <article>
            <span className="plusTier">Plus</span>
            <p>
              Unlimited two-way interaction, the full voice library, multi-pet individual learning, and 7 / 30-day
              trends with on-device AI weekly reports. ¥1 monthly or ¥6 yearly (about 50% off, auto-renewing and
              cancellable anytime), or a one-time ¥12 lifetime unlock. Payments are handled securely by Apple StoreKit.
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
          Raw recordings are never uploaded. Pet profiles, acoustic signatures, analyses, recordings, favorites, and
          interaction feedback stay on your device; recordings are only included in your own device backup.
        </p>
      </section>

      <section className="download shell" aria-labelledby="download-title">
        <div>
          <span>Early access</span>
          <h2 id="download-title">Try TailTalk now with TestFlight</h2>
          <p>Available for iPhone. The current beta requires no account and includes all on-device features.</p>
        </div>
        <a className="primaryAction" href={testFlightUrl} target="_blank" rel="noreferrer">
          Open TestFlight <span aria-hidden="true">↗</span>
        </a>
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
