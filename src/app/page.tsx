
const tools = [
  {
    number: "01",
    icon: "✳",
    title: "1RM 계산기",
    description: "나의 최대 운동 중량 알아보기",
    href: "/calculator/1rm",
  },
  {
    number: "02",
    icon: "◒",
    title: "칼로리 계산기",
    description: "하루에 필요한 에너지 계산하기",
    href: "/calculator/calories",
  },
  {
    number: "03",
    icon: "◈",
    title: "영양소 계산기",
    description: "나에게 맞는 탄단지 비율 찾기",
    href: "/calculator/nutrition",
  },
  {
    number: "04",
    icon: "♡",
    title: "맞춤 식단 가이드",
    description: "나의 목표에 맞는 식단 알아보기",
    href: "/meal-plan",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a href="/" className="brand">
          pitly<span>.</span>
        </a>
        <span className="brand-caption">YOUR FITNESS COMPANION</span>
        <button className="menu-button" aria-label="메뉴">
          <span />
          <span />
        </button>
      </header>

      <section className="hero">
        <div className="hero-label">
          <span className="label-dot" />
          FITNESS MADE SIMPLE
        </div>

        <h1>
          오늘도 가볍게,
          <br />
          <span>건강하게.</span>
        </h1>

        <p className="hero-description">
          운동과 영양에 필요한 계산을
          <br />
          피틀리와 함께 간편하게 시작해 보세요.
        </p>

        <a href="#calculators" className="hero-button">
          계산기 둘러보기 <span>↗</span>
        </a>

        <div className="hero-decoration">
          <span className="deco-circle circle-one" />
          <span className="deco-circle circle-two" />
          <span className="deco-star">✳</span>
          <span className="deco-text">A LITTLE BETTER<br />EVERY DAY</span>
        </div>
      </section>

      <section className="calculator-section" id="calculators">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PITLY TOOLS</span>
            <h2>무엇을 계산할까요?</h2>
          </div>
          <span className="tool-count">04 TOOLS</span>
        </div>

        <div className="tool-list">
          {tools.map((tool) => (
            <a href={tool.href} className="tool-card" key={tool.number}>
              <div className="tool-icon">{tool.icon}</div>
              <div className="tool-info">
                <span className="tool-number">{tool.number}</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>
              <span className="tool-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="note-card">
        <span className="eyebrow">A LITTLE FITNESS NOTE</span>
        <h2>
          작은 습관이
          <br />
          큰 변화를 만들어요.
        </h2>
        <p>
          완벽하지 않아도 괜찮아요.
          <br />
          오늘의 나에게 맞는 건강한 습관을 찾아보세요.
        </p>
        <span className="note-symbol">✳</span>
      </section>

      <footer className="footer">
        <a href="/" className="footer-brand">pitly.</a>
        <p>운동과 영양, 조금 더 쉽고 즐겁게.</p>
        <div className="footer-links">
          <a href="/about">소개</a>
          <a href="/privacy">개인정보처리방침</a>
          <a href="/contact">문의</a>
        </div>
        <span className="copyright">© 2026 PITLY. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}
