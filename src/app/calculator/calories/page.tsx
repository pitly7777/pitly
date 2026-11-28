
"use client";

import { useState } from "react";

const activityLevels = [
  {
    value: "1.2",
    label: "거의 운동하지 않음",
    description: "주로 앉아서 생활, 운동 거의 없음",
  },
  {
    value: "1.375",
    label: "가벼운 활동",
    description: "주 1~3회 가벼운 운동",
  },
  {
    value: "1.55",
    label: "보통 활동",
    description: "주 3~5회 운동",
  },
  {
    value: "1.725",
    label: "높은 활동",
    description: "주 6~7회 강도 높은 운동",
  },
  {
    value: "1.9",
    label: "매우 높은 활동",
    description: "강도 높은 운동과 육체노동 병행",
  },
];

export default function CaloriesPage() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("25");
  const [height, setHeight] = useState("180");
  const [weight, setWeight] = useState("80");
  const [activity, setActivity] = useState("1.55");
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState("");

  const ageValue = Number(age);
  const heightValue = Number(height);
  const weightValue = Number(weight);
  const activityValue = Number(activity);

  const validInput =
    age.trim() !== "" &&
    height.trim() !== "" &&
    weight.trim() !== "" &&
    Number.isFinite(ageValue) &&
    Number.isFinite(heightValue) &&
    Number.isFinite(weightValue) &&
    ageValue >= 18 &&
    ageValue <= 100 &&
    heightValue > 0 &&
    weightValue > 0 &&
    heightValue <= 250 &&
    weightValue <= 400;

  const bmr = validInput
    ? 10 * weightValue +
      6.25 * heightValue -
      5 * ageValue +
      (gender === "male" ? 5 : -161)
    : 0;

  const tdee = bmr * activityValue;

  const calorieTargets = [
    {
      title: "체중 감량",
      calories: Math.round(tdee - 400),
      description: "유지 칼로리보다 하루 약 400kcal 적게",
      type: "cut",
    },
    {
      title: "체중 유지",
      calories: Math.round(tdee),
      description: "현재 체중 유지를 위한 예상 섭취량",
      type: "maintain",
    },
    {
      title: "근육 증가",
      calories: Math.round(tdee + 250),
      description: "유지 칼로리보다 하루 약 250kcal 많이",
      type: "bulk",
    },
  ];

  function calculate() {
    if (!validInput) {
      setError(
        "나이, 키, 체중을 올바르게 입력해 주세요. 나이는 만 18~100세로 입력할 수 있어요."
      );
      setCalculated(false);
      return;
    }

    setError("");
    setCalculated(true);
  }

  function reset() {
    setCalculated(false);
    setError("");
  }

  return (
    <main className="site-shell calorie-page">
      <header className="topbar">
        <a href="/" className="brand">
          pitly<span>.</span>
        </a>
        <span className="brand-caption">YOUR FITNESS COMPANION</span>
        <a href="/" className="back-button">
          홈으로
        </a>
      </header>

      <div className="calculator-heading">
        <span className="eyebrow">PITLY FITNESS TOOLS</span>
        <h1>
          나에게 필요한
          <br />
          <span>하루 칼로리는?</span>
        </h1>
        <p>
          신체 정보와 활동량을 입력하고
          <br />
          나에게 맞는 하루 섭취 열량을 확인해 보세요.
        </p>
      </div>

      <section className="calculator-box">
        <div className="form-group">
          <label>성별</label>
          <div className="gender-options">
            <button
              type="button"
              className={`gender-button ${gender === "male" ? "selected" : ""}`}
              onClick={() => {
                setGender("male");
                reset();
              }}
            >
              남성
            </button>
            <button
              type="button"
              className={`gender-button ${gender === "female" ? "selected" : ""}`}
              onClick={() => {
                setGender("female");
                reset();
              }}
            >
              여성
            </button>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="age">나이</label>
          <div className="input-with-unit">
            <input
              id="age"
              type="number"
              inputMode="numeric"
              placeholder="예: 25"
              value={age}
              onChange={(e) => {
                setAge(e.target.value);
                reset();
              }}
            />
            <span>세</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="height">키</label>
          <div className="input-with-unit">
            <input
              id="height"
              type="number"
              inputMode="decimal"
              placeholder="예: 180"
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                reset();
              }}
            />
            <span>cm</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="body-weight">체중</label>
          <div className="input-with-unit">
            <input
              id="body-weight"
              type="number"
              inputMode="decimal"
              placeholder="예: 80"
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                reset();
              }}
            />
            <span>kg</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="activity">평소 활동량</label>
          <select
            id="activity"
            value={activity}
            onChange={(e) => {
              setActivity(e.target.value);
              reset();
            }}
          >
            {activityLevels.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <p className="activity-description">
            {activityLevels.find((item) => item.value === activity)?.description}
          </p>
        </div>

        {error && (
          <p className="calculator-error" role="alert">
            {error}
          </p>
        )}

        <button className="calculate-button" onClick={calculate}>
          하루 칼로리 계산하기 <span>↗</span>
        </button>
      </section>

      {calculated && (
        <>
          <section className="result-box calorie-main-result">
            <span className="eyebrow">YOUR DAILY ENERGY</span>
            <h2>나의 기초대사량</h2>
            <div className="calorie-big-number">
              {Math.round(bmr).toLocaleString("ko-KR")}
              <span>kcal</span>
            </div>
            <p className="result-description">
              아무런 활동을 하지 않아도 생명 유지에 필요한
              예상 에너지예요.
            </p>

            <div className="calorie-divider" />

            <span className="eyebrow">TOTAL DAILY ENERGY EXPENDITURE</span>
            <h2>하루 유지 칼로리</h2>
            <div className="calorie-big-number secondary-number">
              {Math.round(tdee).toLocaleString("ko-KR")}
              <span>kcal</span>
            </div>
            <p className="result-description">
              선택한 활동량을 반영한 하루 예상 에너지 소비량이에요.
            </p>
          </section>

          <section className="calorie-target-section">
            <div className="formula-section-heading">
              <span className="eyebrow">DAILY CALORIE GOALS</span>
              <h2>목표별 권장 섭취량</h2>
              <p>유지 칼로리를 기준으로 계산한 시작점이에요.</p>
            </div>

            <div className="calorie-target-list">
              {calorieTargets.map((target) => (
                <div
                  className={`calorie-target-card ${target.type}`}
                  key={target.type}
                >
                  <div>
                    <h3>{target.title}</h3>
                    <p>{target.description}</p>
                  </div>
                  <strong>
                    {target.calories.toLocaleString("ko-KR")}
                    <span> kcal</span>
                  </strong>
                </div>
              ))}
            </div>
          </section>

          <section className="info-card">
            <span className="eyebrow">YOUR CALCULATION</span>
            <h2>계산에 사용한 정보</h2>
            <div className="calorie-info-row">
              <span>성별</span>
              <strong>{gender === "male" ? "남성" : "여성"}</strong>
            </div>
            <div className="calorie-info-row">
              <span>나이</span>
              <strong>{ageValue}세</strong>
            </div>
            <div className="calorie-info-row">
              <span>키 / 체중</span>
              <strong>
                {heightValue}cm / {weightValue}kg
              </strong>
            </div>
            <div className="calorie-info-row">
              <span>활동 수준</span>
              <strong>
                {activityLevels.find((item) => item.value === activity)?.label}
              </strong>
            </div>
          </section>
        </>
      )}

      <section className="info-card calorie-guide">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2>어떻게 계산하나요?</h2>
        <p>
          기초대사량은 Mifflin-St Jeor 공식을 사용해 추정합니다.
          성별, 나이, 키, 체중을 반영하는 방식이에요.
        </p>
        <p>
          하루 유지 칼로리는 기초대사량에 활동계수를 곱해
          계산합니다. 실제 소비량은 생활 습관과 운동 강도에
          따라 달라질 수 있어요.
        </p>
        <p>
          감량과 근육 증가 칼로리는 유지 칼로리를 기준으로 한
          출발점이며, 실제 체중 변화에 따라 조정해야 합니다.
        </p>
      </section>

      <footer className="footer">
        <a href="/" className="footer-brand">
          pitly.
        </a>
        <p>운동과 영양, 조금 더 쉽고 즐겁게.</p>
        <span className="copyright">
          © 2026 PITLY. ALL RIGHTS RESERVED.
        </span>
      </footer>
    </main>
  );
}
