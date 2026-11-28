
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pitly-3yc.pages.dev"),
  title: {
    default: "PITLY | 무료 운동·칼로리·영양소 계산기",
    template: "%s | PITLY",
  },
  description:
    "PITLY에서 1RM 운동 중량, 기초대사량, 하루 권장 칼로리, 탄수화물·단백질·지방 섭취량을 간편하게 계산해 보세요.",
  applicationName: "PITLY",
  keywords: [
    "1RM 계산기",
    "벤치프레스 1RM",
    "스쿼트 1RM",
    "기초대사량 계산기",
    "칼로리 계산기",
    "탄단지 계산기",
    "다이어트 식단",
    "벌크업 식단",
    "원알엠 계산기",
  ],
  openGraph: {
    title: "PITLY | 무료 운동·칼로리·영양소 계산기",
    description:
      "운동 중량부터 칼로리, 영양소까지. PITLY에서 간편하게 계산하세요.",
    siteName: "PITLY",
    locale: "ko_KR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3920470010655617"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
