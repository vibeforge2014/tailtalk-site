import Link from "next/link";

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

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="主导航">
        <Link className="brand" href="/">
          <img src="/app-icon.png" alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link href="/privacy">隐私政策</Link>
          <Link href="/support">支持</Link>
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
          <Link className="textAction" href="/privacy">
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
          <Link href="/privacy">隐私政策</Link>
          <Link href="/terms">使用条款</Link>
          <Link href="/support">支持</Link>
        </div>
        <p className="copyright">© 2026 TailTalk</p>
      </footer>
    </main>
  );
}
