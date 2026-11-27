
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "기초대사량 계산기 | 하루 권장 칼로리 계산",
  description:
    "성별, 나이, 키, 몸무게와 활동량을 입력해 기초대사량(BMR)과 하루 총에너지소비량(TDEE)을 계산하고 다이어트 및 벌크업 목표 칼로리를 확인해 보세요.",
  keywords: [
    "기초대사량 계산기",
    "BMR 계산기",
    "하루 권장 칼로리",
    "칼로리 계산기",
    "TDEE 계산기",
    "다이어트 칼로리",
    "벌크업 칼로리",
  ],
};

export default function CaloriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
