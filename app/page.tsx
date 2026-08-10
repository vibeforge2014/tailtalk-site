import Link from "next/link";
import { sitePath } from "@/lib/site-path";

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
    icon: "🎙️",
    title: "双向交流",
    body: "你说的话，变成温和的低刺激短音；录一段宠物叫声，得到情绪倾向、可能意图、判断依据和互动建议。",
  },
  {
    icon: "🧠",
    title: "个体学习",
    body: "基于设备端的声学签名（音高、频谱、MFCC）与你的反馈，逐步形成这只宠物专属的行为画像，越用越贴近它。",
  },
  {
    icon: "🐾",
    title: "声音库",
    body: "真实录音素材、CC0 授权、来源透明，并按风险分级安全播放：单段、不超 3 秒、不做变速变调。",
  },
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
          <a className="primaryAction" href="mailto:support@tailtalk.app">
            联系我们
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

      <section className="features shell" aria-labelledby="features-title">
        <div className="sectionIntro">
          <span>核心能力</span>
          <h2 id="features-title">三件事，把每次交流接起来</h2>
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
              每月 5 次双向互动，个体学习核心能力完全免费。未收藏录音按每只宠物 90 天或 200 条滚动清理。
            </p>
          </article>
          <article>
            <span className="plusTier">Plus</span>
            <p>
              解锁无限双向互动、完整语音包、多宠物个体学习，以及 7 / 30 天趋势与设备端 AI 周报。支付由 Apple
              StoreKit 安全处理。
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
          原始录音不会上传；宠物档案、分析摘要和互动反馈保存在设备本地。购买与订阅由 Apple StoreKit
          处理，TailTalk 不保存完整支付信息。
        </p>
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
