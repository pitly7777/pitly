
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "1RM 계산기 | 벤치프레스·스쿼트 중량 계산",
  description:
    "운동 중량과 반복 횟수를 입력해 벤치프레스, 스쿼트, 데드리프트 등의 예상 1RM을 계산해 보세요. 운동별 추정 공식과 중량별 훈련 기준을 제공합니다.",
  keywords: [
    "1RM 계산기",
    "1RM 측정",
    "벤치프레스 1RM",
    "스쿼트 1RM",
    "데드리프트 1RM",
    "원알엠 계산",
  ],
};

export default function OneRmLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
