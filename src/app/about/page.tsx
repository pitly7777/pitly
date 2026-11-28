
const sections = [
  {
    title: "PITLY는 어떤 서비스인가요?",
    paragraphs: [
      "PITLY(피틀리)는 운동과 영양 관리를 조금 더 쉽고 즐겁게 할 수 있도록 돕는 온라인 피트니스 도구입니다.",
      "복잡한 계산이나 번거로운 정보 탐색 대신, 필요한 정보를 입력하면 운동과 식단 관리에 참고할 수 있는 결과를 간편하게 확인할 수 있도록 만들었습니다.",
      "운동을 막 시작한 사람부터 꾸준히 자기 관리를 이어가는 사람까지, 누구나 부담 없이 이용할 수 있는 서비스를 지향합니다."
    ],
  },
  {
    title: "PITLY의 주요 기능",
    paragraphs: [
      "1RM 계산기: 운동 중량과 반복 횟수를 입력하면 주요 운동의 추정 1회 최대 중량을 계산합니다. 벤치프레스, 스쿼트, 데드리프트 등 다양한 운동의 중량 관리에 참고할 수 있습니다.",
      "칼로리 계산기: 나이, 신장, 체중, 성별 및 활동 수준을 바탕으로 기초대사량과 하루 총 에너지 소비량을 추정합니다.",
      "영양소 계산기: 체중과 목표 칼로리를 바탕으로 단백질, 탄수화물, 지방의 하루 섭취 목표를 계산하고 식사별 섭취량을 나누어 확인할 수 있습니다.",
      "식단 생성기: 설정한 신체 정보와 섭취 목표에 맞춰 운동 및 영양 관리에 참고할 수 있는 식단 구성을 제안합니다."
    ],
  },
  {
    title: "우리가 중요하게 생각하는 것",
    paragraphs: [
      "간편함: 복잡한 절차 없이 필요한 정보를 빠르게 입력하고 결과를 확인할 수 있도록 합니다.",
      "실용성: 운동과 식단 관리에 실제로 참고할 수 있는 정보를 제공하는 데 집중합니다.",
      "접근성: 별도의 회원가입 없이 누구나 주요 계산 도구를 이용할 수 있도록 운영합니다.",
      "지속적인 개선: 이용자의 의견과 서비스 운영 경험을 바탕으로 기능과 사용성을 개선해 나갑니다."
    ],
  },
  {
    title: "계산 결과 및 이용 시 참고사항",
    paragraphs: [
      "PITLY에서 제공하는 계산 결과와 식단 구성은 일반적인 공식과 입력 정보를 바탕으로 산출한 추정치 또는 참고 자료입니다.",
      "실제 기초대사량, 에너지 소비량, 운동 수행 능력 및 영양 요구량은 개인의 신체 상태와 생활 환경에 따라 달라질 수 있습니다.",
      "계산 결과가 의학적 진단, 치료 또는 전문적인 영양 상담을 대체하지는 않습니다. 질환이나 건강상 특별한 관리가 필요한 경우 의료진 또는 관련 전문가와 상담하시기 바랍니다.",
      "식단 생성 결과 역시 개인의 알레르기, 질환, 식품 선호 및 실제 식품의 영양 성분 차이를 모두 반영하지 않을 수 있으므로 이용 전 확인이 필요합니다."
    ],
  },
  {
    title: "운영 및 문의",
    paragraphs: [
      "PITLY는 이용자가 운동과 영양 관리를 보다 편리하게 이어갈 수 있도록 운영되는 서비스입니다.",
      "서비스 이용 중 오류를 발견하거나 개선 의견 및 기타 문의 사항이 있다면 아래 이메일로 연락해 주세요."
    ],
  },
];

export default function AboutPage() {
  return (
    <main className="site-shell privacy-page">
      <header className="topbar">
        <a href="/" className="brand">
          pitly<span>.</span>
        </a>
        <span className="brand-caption">YOUR FITNESS COMPANION</span>
        <a href="/" className="meal-home-link">
          홈으로 ↗
        </a>
      </header>

      <section className="privacy-hero">
        <span className="meal-eyebrow">ABOUT PITLY</span>
        <h1>PITLY 소개</h1>
        <p>
          운동과 영양, 조금 더 쉽고 즐겁게.
          나만의 건강한 루틴을 만들어 가는 공간입니다.
        </p>
      </section>

      <section className="privacy-content">
        <div className="privacy-intro">
          작은 계산 하나부터 매일의 운동과 식단까지.
          PITLY는 자기 관리를 시작하고 지속하는 과정이
          조금 더 간편해질 수 있도록 돕습니다.
        </div>

        {sections.map((section) => (
          <article className="privacy-section" key={section.title}>
            <h2>{section.title}</h2>
            <div className="privacy-section-body">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}

        <div className="privacy-contact">
          <strong>서비스 관련 문의</strong>
          <a href="mailto:asxce7777@gmail.com">
            asxce7777@gmail.com
          </a>
        </div>
      </section>

      <footer className="footer">
        <a href="/" className="footer-brand">pitly.</a>
        <p>운동과 영양, 조금 더 쉽고 즐겁게.</p>
        <span className="copyright">
          © 2026 PITLY. ALL RIGHTS RESERVED.
        </span>
      </footer>
    </main>
  );
}
