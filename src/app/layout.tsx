
import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pitly-3yc.pages.dev"),
  title: {
    default: "PITLY | 원알엠·칼로리·영양소 계산기",
    template: "%s | PITLY",
  },
  description:
    "무료 원알엠(1RM) 계산기, 기초대사량 및 하루 권장 칼로리 계산기, 단백질·탄수화물·지방 섭취량 계산기와 보디빌딩 식단 생성기를 이용해 보세요.",
  applicationName: "PITLY",
  keywords: [
    "원알엠 계산기",
    "1RM 계산기",
    "벤치프레스 1RM",
    "스쿼트 1RM",
    "데드리프트 1RM",
    "기초대사량 계산기",
    "칼로리 계산기",
    "탄단지 계산기",
    "단백질 섭취량 계산기",
    "보디빌딩 식단",
    "다이어트 식단",
    "벌크업 식단",
  ],
  openGraph: {
    title: "PITLY | 원알엠·칼로리·영양소 계산기",
    description:
      "운동 중량부터 칼로리, 영양소, 보디빌딩 식단까지. PITLY에서 간편하게 계산하세요.",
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
      <body className="min-h-full flex flex-col">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-30M1FB3BJT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-30M1FB3BJT');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
