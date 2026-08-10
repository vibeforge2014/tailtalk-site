import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "使用条款",
  description: "TailTalk 使用与订阅条款。",
};

export default function TermsPage() {
  return (
    <main className="legalPage">
      <nav className="nav shell">
        <Link className="brand" href={sitePath("/")}>
          <img src={sitePath("/app-icon.png")} alt="" />
          <span>TailTalk</span>
        </Link>
        <div className="navLinks">
          <Link className="textAction" href={sitePath("/support")}>
            获取支持
          </Link>
          <Link className="langToggle" href={sitePath("/en/terms")} hrefLang="en" lang="en">
            English
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">TERMS</span>
          <h1>使用条款</h1>
          <p>更新日期：2026 年 7 月 26 日</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>服务性质</h2>
          <p>
            TailTalk 根据宠物声音、行为、场景和历史反馈提供概率性的情绪识别、可能意图、判断依据与互动建议。分析结果可能不准确，不构成确定的语言翻译。
          </p>
        </section>
        <section>
          <h2>健康声明</h2>
          <p>
            TailTalk 不提供兽医诊断、治疗或紧急医疗服务。健康相关提示只用于帮助记录和观察，不能替代持证兽医的检查与意见。
          </p>
        </section>
        <section>
          <h2>自动续期订阅</h2>
          <p>
            TailTalk Plus 的费用将在确认购买时通过 Apple ID 收取。订阅会自动续期，除非你在当前订阅期结束至少 24
            小时前取消。你可以在 Apple ID 的订阅设置中管理或取消订阅。实际价格、试用与续期日期以 App Store
            展示为准。
          </p>
        </section>
        <section>
          <h2>合理使用</h2>
          <p>
            你同意不滥用、干扰、逆向破坏或将本服务用于违法用途。我们可能为维护安全、稳定性和合规要求调整或停止部分功能。
          </p>
        </section>
        <section>
          <h2>Apple 标准许可协议</h2>
          <p>
            除本条款外，应用许可还受{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Apple 标准最终用户许可协议
            </a>{" "}
            约束。
          </p>
        </section>
        <section>
          <h2>联系我们</h2>
          <p>
            对条款有疑问，请发送邮件至{" "}
            <EmailLink />。
          </p>
        </section>
      </article>
    </main>
  );
}
