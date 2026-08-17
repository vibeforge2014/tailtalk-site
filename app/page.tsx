import Link from "next/link";
import { sitePath } from "@/lib/site-path";

const testFlightUrl = "https://testflight.apple.com/join/W2Fsn6Fz";

const principles = [
  {
    number: "01",
    title: "概率，而非断言",
    body: "分析结果使用情绪倾向、可能意图和匹配度表达，不把宠物行为包装成确定的语言翻译。",
  },
  {
    number: "02",
    title: "观察，而非诊断",
    body: "健康相关内容只提供记录与就医观察建议，不进行疾病诊断，也不替代持证兽医。",
  },
  {
    number: "03",
    title: "反馈，让理解更贴近个体",
    body: "记录互动后的真实反应与准确度反馈，用连续线索逐步形成专属的行为画像。",
  },
];

const features = [
  {
    icon: "💬",
    title: "连续对话",
    body: "表达想说的话、播放一次安全短声、收听宠物回应，再根据上下文决定下一句；每场最多 3 回合。",
  },
  {
    icon: "🎙️",
    title: "理解叫声",
    body: "录制 3–15 秒猫狗叫声并补充场景，获得情绪倾向、可能意图、匹配度、判断依据和行动建议。",
  },
  {
    icon: "🧠",
    title: "个体学习",
    body: "5 条合格录音后启用个体声音比较；达到 10 条并覆盖至少 3 天后，提供 7 / 30 天趋势与设备端周报。",
  },
  {
    icon: "🐾",
    title: "声音库",
    body: "精选猫狗真实录音，来源和许可可查，并按风险分级播放；自动互动只使用低刺激素材，单段不超过 3 秒。",
  },
];

const screenshots = [
  { src: "/screenshots/zh/conversation-home.png", alt: "TailTalk 交流首页" },
  { src: "/screenshots/zh/guided-conversation.png", alt: "TailTalk 连续对话" },
  { src: "/screenshots/zh/pet-sound-insights.png", alt: "TailTalk 宠物叫声分析" },
  { src: "/screenshots/zh/voice-library.png", alt: "TailTalk 真实声音库" },
  { src: "/screenshots/zh/private-pet-profile.png", alt: "TailTalk 本地宠物档案" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="主导航">
        <Link className="brand" href={sitePath("/")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link href={sitePath("/privacy")}>隐私政策</Link>
          <Link href={sitePath("/support")}>支持</Link>
          <Link className="langToggle" href={sitePath("/en")} hrefLang="en" lang="en">
            English
          </Link>
        </div>
      </nav>

      <section className="hero shell">
        <div className="eyebrow">PET EMOTION & BEHAVIOR</div>
        <h1>
          更细心地理解
          <br />
          它此刻的感受
        </h1>
        <p className="heroCopy">
          TailTalk 结合宠物声音、行为和场景线索，提供概率性的情绪识别、可能意图与低风险互动建议。
        </p>
        <div className="heroActions">
          <a className="primaryAction" href={testFlightUrl} target="_blank" rel="noreferrer">
            在 TestFlight 下载 <span aria-hidden="true">↗</span>
          </a>
          <Link className="textAction" href={sitePath("/privacy")}>
            了解数据如何处理 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="petCard" aria-label="TailTalk 分析示例">
          <div className="petCardTop">
            <span>小豆的情绪线索</span>
            <span className="confidence">匹配度 78%</span>
          </div>
          <div className="emotion">期待互动</div>
          <p>可能想获得关注，或邀请主人一起玩耍。</p>
          <div className="suggestion">
            <span>互动建议</span>
            先蹲下并保持轻柔语气，观察它是否主动靠近。
          </div>
          <small>AI 分析结果 · 概率判断，不是逐字翻译</small>
        </div>
      </section>

      <section className="screenshots shell" aria-labelledby="screenshots-title">
        <div className="sectionIntro">
          <span>真实产品画面</span>
          <h2 id="screenshots-title">从一句话开始，完成一次更有依据的互动</h2>
        </div>
        <p className="screenshotsCopy">
          输入文字或说一句话，TailTalk 会在设备端理解互动目标并匹配真实猫狗录音；你也可以录下宠物叫声，结合场景查看可能的情绪、意图与下一步建议。
        </p>
        <div className="screenshotRail" aria-label="TailTalk 应用截图">
          {screenshots.map((screenshot) => (
            <figure key={screenshot.src}>
              <img src={sitePath(screenshot.src)} alt={screenshot.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="features shell" aria-labelledby="features-title">
        <div className="sectionIntro">
          <span>核心能力</span>
          <h2 id="features-title">从表达、回应到个体理解</h2>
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
          <span>我们的原则</span>
          <h2 id="principles-title">有趣，也足够诚实</h2>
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
          <h2>免费开始，需要更多时解锁</h2>
        </div>
        <div className="plusGrid">
          <article>
            <span className="plusTier">免费</span>
            <p>
              每月 5 次双向互动，个体学习核心能力完全免费。分析成功的叫声保存在设备端，未收藏录音按每只宠物 90 天或
              200 条滚动清理，收藏样本永久保留。
            </p>
          </article>
          <article>
            <span className="plusTier">Plus</span>
            <p>
              解锁无限双向互动、完整语音包、多宠物个体学习，以及 7 / 30 天趋势与设备端 AI 周报。月度 ¥1、年度 ¥6（省约
              50%，自动续订可随时取消），也可 ¥12 一次买断永久使用。支付由 Apple StoreKit 安全处理。
            </p>
          </article>
        </div>
      </section>

      <section className="trust shell">
        <div>
          <span className="pill">隐私优先</span>
          <h2>当前版本的数据留在你的设备上</h2>
        </div>
        <p>
          原始录音不会上传；宠物档案、声学签名、分析摘要、录音、收藏和互动反馈都保存在设备本地，且录音不进入 iCloud 备份。
        </p>
      </section>

      <section className="download shell" aria-labelledby="download-title">
        <div>
          <span>抢先体验</span>
          <h2 id="download-title">现在通过 TestFlight 体验 TailTalk</h2>
          <p>支持 iPhone。当前测试版本无需注册账号，完整本地功能均可使用。</p>
        </div>
        <a className="primaryAction" href={testFlightUrl} target="_blank" rel="noreferrer">
          前往 TestFlight <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="footer shell">
        <div>
          <strong>TailTalk</strong>
          <p>宠物情绪识别与互动记录</p>
        </div>
        <div className="footerLinks">
          <Link href={sitePath("/privacy")}>隐私政策</Link>
          <Link href={sitePath("/terms")}>使用条款</Link>
          <Link href={sitePath("/support")}>支持</Link>
          <Link className="langToggle" href={sitePath("/en")} hrefLang="en" lang="en">
            English
          </Link>
        </div>
        <p className="copyright">© 2026 TailTalk</p>
      </footer>
    </main>
  );
}
