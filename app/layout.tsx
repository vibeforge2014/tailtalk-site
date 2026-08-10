import "./globals.css";

import type { Metadata } from "next";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: {
    default: "TailTalk｜宠物情绪识别与互动记录",
    template: "%s｜TailTalk",
  },
  description:
    "结合宠物声音、行为和场景线索，提供概率性的情绪识别、可能意图与互动建议。",
  icons: {
    icon: sitePath("/app-icon.png"),
    apple: sitePath("/app-icon.png"),
  },
  openGraph: {
    title: "TailTalk｜更细心地理解它此刻的感受",
    description: "宠物情绪识别、可能意图与互动记录。",
    type: "website",
    locale: "zh_CN",
    images: [
      {
        url: sitePath("/og.png"),
        width: 1536,
        height: 1024,
        alt: "TailTalk 宠物情绪识别与互动记录",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TailTalk｜更细心地理解它此刻的感受",
    description: "宠物情绪识别、可能意图与互动记录。",
    images: [sitePath("/og.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
