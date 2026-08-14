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
          <p>更新日期：2026 年 8 月 11 日</p>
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
          <h2>当前功能与未来购买</h2>
          <p>
            当前版本未启用订阅收费，应用内本地功能完整开放。若未来启用 TailTalk Plus 或其他 App 内购买，实际价格、试用、续期与取消规则将以购买页面和 App Store 展示为准，并由 Apple StoreKit 处理。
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
