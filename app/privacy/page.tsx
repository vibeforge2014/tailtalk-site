import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/email-link";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "隐私政策",
  description: "TailTalk 隐私政策与数据处理说明。",
};

export default function PrivacyPage() {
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
          <Link className="langToggle" href={sitePath("/en/privacy")} hrefLang="en" lang="en">
            English
          </Link>
        </div>
      </nav>
      <header className="legalHeader">
        <div className="shell">
          <span className="eyebrow">PRIVACY</span>
          <h1>隐私政策</h1>
          <p>更新日期：2026 年 12 月 19 日</p>
        </div>
      </header>
      <article className="legalContent shell">
        <section>
          <h2>我们的隐私原则</h2>
          <p>
            TailTalk 以数据最小化为原则。当前版本不要求注册账号，不使用广告追踪，也不会把原始宠物录音上传到服务器。
          </p>
        </section>
        <section>
          <h2>我们处理的信息</h2>
          <ul>
            <li>你创建的宠物档案，例如昵称、物种和年龄信息。</li>
            <li>你主动输入的行为、场景描述和互动笔记。</li>
            <li>分析摘要、可能意图、互动建议、后续反应与准确度反馈。</li>
            <li>完成应用功能所需的本地偏好，例如引导状态、收藏和播放安全设置。</li>
          </ul>
        </section>
        <section>
          <h2>录音与麦克风</h2>
          <p>
            麦克风只会在你主动开始录音后启用。主人语音优先使用设备端语音识别；分析成功的宠物叫声会保存在设备端，用于个体比较和回放。录音按每只宠物 90 天或 200 条自动清理，收藏样本除外；TailTalk 不上传原始录音。
          </p>
        </section>
        <section>
          <h2>本地存储与删除</h2>
          <p>
            宠物档案、声学签名、分析摘要、录音、收藏、互动记录和反馈保存在你的设备本地，不会上传给 TailTalk。录音和专属音色受系统文件保护，并随设备备份（如已开启 iCloud 云备份）一起备份。你可以在应用内删除相关数据；卸载应用也会删除本地数据。
          </p>
        </section>
        <section>
          <h2>购买与支付</h2>
          <p>
            当前版本未启用订阅收费。若未来提供 App 内购买，购买状态和支付将由 Apple StoreKit 与 App Store 处理，TailTalk 不读取或保存你的完整银行卡或支付账户信息。
          </p>
        </section>
        <section>
          <h2>通知</h2>
          <p>
            只有在你明确选择提醒时间后，TailTalk 才会请求通知权限并创建本地提醒。你可以随时在系统设置中关闭通知。
          </p>
        </section>
        <section>
          <h2>第三方共享与追踪</h2>
          <p>
            当前版本不出售个人数据，不将数据用于跨应用广告追踪，也不向第三方分析或广告服务提供宠物档案与互动记录。
          </p>
        </section>
        <section>
          <h2>未来变化</h2>
          <p>
            如果未来引入云端模型或账号同步，我们会在数据上传前说明用途、保存期限和撤回方式，并在需要时再次取得你的明确同意，同时更新本政策。
          </p>
        </section>
        <section>
          <h2>联系我们</h2>
          <p>
            对隐私政策或数据处理有疑问，请发送邮件至{" "}
            <EmailLink />。
          </p>
        </section>
      </article>
    </main>
  );
}
