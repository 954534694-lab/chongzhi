import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "爱充 · aichong.online",
  description: "一键开通 ChatGPT Plus，安全省心、快速到账。本站与 OpenAI 无关。",
  openGraph: {
    title: "爱充 · aichong.online",
    description: "一键开通 ChatGPT Plus，安全省心、快速到账。",
    url: "https://aichong.online",
    siteName: "爱充 aichong.online",
    type: "website",
    locale: "zh_CN"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}