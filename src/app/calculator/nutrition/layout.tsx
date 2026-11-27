
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "탄단지 계산기 | 단백질·탄수화물·지방 섭취량",
  description:
    "체중과 목표 칼로리를 기준으로 하루 단백질, 탄수화물, 지방 섭취량을 계산해 보세요. 음식별 영양정보와 식단 구성도 간편하게 확인할 수 있습니다.",
  keywords: [
    "식단 계산기",
    "단백질 섭취량 계산",
    "다이어트 식단",
    "벌크업 식단",
    "하루 단백질 권장량",
    "다이어트 식단 계산기",
    "벌크업 식단 계산기",
    "영양소 계산기",
  ],
};

export default function NutritionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
