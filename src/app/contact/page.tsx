export default function ContactPage() {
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
        <span className="meal-eyebrow">CONTACT PITLY</span>
        <h1>문의하기</h1>
        <p>
          서비스 이용 중 불편한 점이나 궁금한 사항이 있으신가요?
          언제든지 편하게 문의해 주세요.
        </p>
      </section>

      <section className="privacy-content">
        <div className="privacy-intro">
          PITLY는 더 나은 운동 및 영양 관리 서비스를 제공하기 위해
          이용자의 의견을 소중하게 생각합니다.
          오류 제보, 기능 개선 제안 및 기타 문의를 환영합니다.
        </div>

        <article className="privacy-section">
          <h2>문의 가능한 내용</h2>
          <div className="privacy-section-body">
            <p>1. 계산기 및 식단 생성기 이용 관련 문의</p>
            <p>2. 서비스 오류 및 기술적인 문제 제보</p>
            <p>3. 새로운 기능 및 개선 사항 제안</p>
            <p>4. 개인정보 및 광고 관련 문의</p>
            <p>5. 기타 서비스 관련 문의</p>
          </div>
        </article>

        <article className="privacy-section">
          <h2>이메일 문의</h2>
          <div className="privacy-section-body">
            <p>
              아래 이메일 주소로 문의 내용을 보내주시면 확인 후
              답변드리겠습니다.
            </p>
          </div>
        </article>

        <div className="privacy-contact">
          <strong>PITLY 고객 문의</strong>
          <a href="mailto:asxce7777@gmail.com">
            asxce7777@gmail.com
          </a>
        </div>

        <article className="privacy-section">
          <h2>문의 시 참고사항</h2>
          <div className="privacy-section-body">
            <p>
              문의 내용과 문제 상황을 구체적으로 작성해 주시면
              보다 정확한 확인과 답변에 도움이 됩니다.
            </p>
            <p>
              개인정보 보호를 위해 비밀번호, 금융정보 등 민감한
              개인정보는 이메일에 포함하지 말아 주세요.
            </p>
          </div>
        </article>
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