import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "支持",
  description: "TailTalk 使用帮助与联系支持。",
};

export default function SupportPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell">
        <Link className="brand" href={sitePath("/")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link className="textAction" href={sitePath("/privacy")}>
            隐私政策
          </Link>
          <Link className="langToggle" href={sitePath("/en/support")} hrefLang="en" lang="en">
            English
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">SUPPORT</span>
          <h1>我们来帮你</h1>
          <p>使用 TailTalk 遇到问题，或想分享建议，都可以联系我们。</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>常见问题</h2>
          <p>
            TailTalk 提供概率性的宠物情绪识别、可能意图和互动建议，不是宠物语言的逐字翻译，也不能进行医疗诊断。
          </p>
        </section>
        <section>
          <h2>录音无法开始</h2>
          <p>
            请前往 iPhone“设置”检查 TailTalk 的麦克风权限。你也可以在分析流程中使用示例片段体验完整功能。
          </p>
        </section>
        <section>
          <h2>恢复或管理订阅</h2>
          <p>
            在 TailTalk 的“我的”页面选择恢复购买，或打开系统订阅管理页面查看、变更和取消订阅。
          </p>
        </section>
        <section>
          <h2>健康与异常行为</h2>
          <p>
            若宠物出现持续、加重或紧急异常，请及时联系当地持证兽医或急诊动物医院。TailTalk 只能帮助记录观察线索。
          </p>
        </section>
        <div className="supportCard">
          <h2>联系支持</h2>
          <p>
            邮件中请附上设备型号、iOS 版本、问题出现的步骤，以及不包含敏感信息的截图。
          </p>
          <EmailLink />
        </div>
      </article>
    </main>
  );
}
