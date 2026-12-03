import type { Metadata, Viewport } from "next";
import { Do_Hyeon } from "next/font/google";
import "./globals.css";
import { APP_TITLE } from "@/lib/config";

const doHyeon = Do_Hyeon({ weight: "400", preload: false, display: "swap", variable: "--font-do-hyeon" });

export const metadata: Metadata = {
  title: APP_TITLE,
  description: "같이 쓰는 쇼핑 리스트",
  robots: { index: false, follow: false }, // 검색에 잡히지 않게
  appleWebApp: { capable: true, title: APP_TITLE, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${doHyeon.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
