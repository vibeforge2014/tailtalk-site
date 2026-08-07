import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vibeforge2014.github.io/tailtalk-site"),
  title: {
    default: "TailTalk — Pet Emotion & Behavior",
    template: "%s — TailTalk",
  },
  description:
    "TailTalk combines your pet's sounds, behavior, and scene cues to offer probabilistic emotion recognition, possible intents, and low-stakes interaction suggestions.",
  icons: {
    icon: "/app-icon.png",
    apple: "/app-icon.png",
  },
  openGraph: {
    title: "TailTalk — Understand how your pet feels, more carefully",
    description: "Pet emotion recognition, possible intents, and interaction notes.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "TailTalk — pet emotion recognition and interaction log",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TailTalk — Understand how your pet feels, more carefully",
    description: "Pet emotion recognition, possible intents, and interaction notes.",
    images: ["/og.png"],
  },
};

export default function EnLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
