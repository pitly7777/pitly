
"use client";

import { useState } from "react";

const exercises = [
  { name: "벤치프레스", method: "mayhew", label: "벤치프레스 특화 추정식" },
  { name: "스쿼트", method: "wathen", label: "스쿼트 특화 추정식" },
  { name: "데드리프트", method: "epley", label: "범용 추정식" },
  { name: "오버헤드 프레스", method: "epley", label: "범용 추정식" },
  { name: "바벨 로우", method: "epley", label: "범용 추정식" },
  { name: "기타 운동", method: "epley", label: "범용 추정식" },
] as const;

function calculate1RM(weight: number, reps: number) {
  if (reps === 1) {
    return {
      epley: weight,
      brzycki: weight,
      lander: weight,
      lombardi: weight,
      mayhew: weight,
      wathen: weight,
    };
  }

  return {
    epley: weight * (1 + reps / 30),
    brzycki: (weight * 36) / (37 - reps),
    lander: (100 * weight) / (101.3 - 2.67123 * reps),
    lombardi: weight * Math.pow(reps, 0.1),
    mayhew:
      (100 * weight) /
      (52.2 + 41.9 * Math.exp(-0.055 * reps)),
    wathen:
      (100 * weight) /
      (48.8 + 53.8 * Math.exp(-0.075 * reps)),
  };
}

const formulaNames = [
  { key: "epley", name: "에플리", description: "범용 선형 추정식" },
  { key: "brzycki", name: "브르지키", description: "반복 횟수 기반 추정식" },
  { key: "lander", name: "랜더", description: "경험적 회귀식" },
  { key: "lombardi", name: "롬바르디", description: "거듭제곱 기반 추정식" },
  { key: "mayhew", name: "메이휴", description: "벤치프레스 연구 기반 식" },
  { key: "wathen", name: "와슨", description: "스쿼트 연구 기반 식" },
] as const;

export default function OneRMPage() {
  const [exercise, setExercise] = useState("벤치프레스");
  const [weight, setWeight] = useState("100");
  const [reps, setReps] = useState("10");
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState("");
const [shareMessage, setShareMessage] = useState("");
  const selectedExercise =
    exercises.find((item) => item.name === exercise) ?? exercises[0];

  const w = Number(weight);
  const r = Number(reps);

  const validInput =
    weight.trim() !== "" &&
    reps.trim() !== "" &&
    Number.isFinite(w) &&
    Number.isFinite(r) &&
    w > 0 &&
    r >= 1 &&
    r <= 12 &&
    Number.isInteger(r);

  const estimates = validInput ? calculate1RM(w, r) : null;

  const mainEstimate = estimates
    ? estimates[selectedExercise.method]
    : 0;

  const values = estimates ? Object.values(estimates) : [];
  const lowest = values.length ? Math.min(...values) : 0;
  const highest = values.length ? Math.max(...values) : 0;

  function calculate() {
    if (!validInput) {
      setError(
        "중량은 0보다 크게, 반복 횟수는 1~12회의 정수로 입력해 주세요."
      );
      setCalculated(false);
      return;
    }

    setError("");
    setCalculated(true);
  }

  function resetResult() {
    setCalculated(false);
    setError("");
  }
function makeShareText() {
  if (!estimates) return "";

  return [
    "🏋️ PITLY | 나의 1RM 계산 결과",
    "",
    `운동 종목: ${exercise}`,
    `수행 중량: ${w}kg`,
    `반복 횟수: ${r}회`,
    "",
    `예상 1RM: ${mainEstimate.toFixed(1)}kg`,
    `적용 공식: ${selectedExercise.label}`,
    "",
    "📊 공식별 예상 결과",
    ...formulaNames.map(
      (formula) =>
        `${formula.name}: ${estimates[formula.key].toFixed(1)}kg`
    ),
    "",
    "※ 공식에 따른 추정값이며 실제 최대 중량과 차이가 있을 수 있습니다.",
    "PITLY | 운동과 영양, 조금 더 쉽고 즐겁게.",
  ].join("\n");
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(makeShareText());
    setShareMessage("결과가 클립보드에 복사됐어요!");
  } catch {
    setShareMessage("복사에 실패했어요. 브라우저 권한을 확인해 주세요.");
  }
}

async function shareResult() {
  const text = makeShareText();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "PITLY 1RM 계산 결과",
        text,
      });
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setShareMessage("공유창을 열지 못했어요.");
      }
    }
  } else {
    await copyResult();
  }
}


  const trainingWeights = estimates
    ? [
        { percent: "60%", value: mainEstimate * 0.6 },
        { percent: "70%", value: mainEstimate * 0.7 },
        { percent: "80%", value: mainEstimate * 0.8 },
        { percent: "85%", value: mainEstimate * 0.85 },
        { percent: "90%", value: mainEstimate * 0.9 },
      ]
    : [];

  return (
    <main className="site-shell calculator-page">
      <header className="topbar">
        <a href="/" className="brand">
          pitly<span>.</span>
        </a>
        <span className="brand-caption">YOUR FITNESS COMPANION</span>
        <a href="/" className="back-button">홈으로</a>
      </header>

      <div className="calculator-heading">
        <span className="eyebrow">PITLY FITNESS TOOLS</span>
        <h1>
          나의 최대 중량,
          <br />
          <span>얼마일까요?</span>
        </h1>
        <p>
          운동 종목에 맞는 추정식과
          <br />
          여섯 가지 공식을 비교해 보세요.
        </p>
      </div>

      <section className="calculator-box">
        <div className="form-group">
          <label htmlFor="exercise">운동 종목</label>
          <select
            id="exercise"
            value={exercise}
            
onChange={(e) => {
  const nextExercise = e.target.value;

  try {
    localStorage.setItem(
      `pitly-1rm-${exercise}`,
      JSON.stringify({ weight, reps })
    );

    const saved = localStorage.getItem(
      `pitly-1rm-${nextExercise}`
    );

    if (saved) {
      const parsed = JSON.parse(saved);
      setWeight(parsed.weight ?? "");
      setReps(parsed.reps ?? "");
    } else {
      setWeight("");
      setReps("");
    }
  } catch {
    setWeight("");
    setReps("");
  }

  setExercise(nextExercise);
  resetResult();
}}

          >
            {exercises.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="weight">수행 중량</label>
          <div className="input-with-unit">
            <input
              id="weight"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.5"
              placeholder="예: 100"
              value={weight}
              
onChange={(e) => {
  const nextWeight = e.target.value;

  setWeight(nextWeight);

  try {
    localStorage.setItem(
      `pitly-1rm-${exercise}`,
      JSON.stringify({
        weight: nextWeight,
        reps: reps,
      })
    );
  } catch {
    // 브라우저 저장이 불가능한 경우에도 계산기는 사용할 수 있어요.
  }

  resetResult();
}}

            />
            <span>kg</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="reps">반복 횟수</label>
          <div className="input-with-unit">
            <input
              id="reps"
              type="number"
              inputMode="numeric"
              min="1"
              max="12"
              step="1"
              placeholder="예: 10"
              value={reps}
              
onChange={(e) => {
  const nextReps = e.target.value;

  setReps(nextReps);

  try {
    localStorage.setItem(
      `pitly-1rm-${exercise}`,
      JSON.stringify({
        weight: weight,
        reps: nextReps,
      })
    );
  } catch {
    // 브라우저 저장이 불가능해도 계산기는 사용할 수 있어요.
  }

  resetResult();
}}

            />
            <span>회</span>
          </div>
        </div>

        {error && <p className="calculator-error">{error}</p>}

        <button className="calculate-button" onClick={calculate}>
          1RM 계산하기 <span>↗</span>
        </button>
      </section>

      {calculated && estimates && (
        <>
          <section className="result-box">
            <span className="eyebrow">YOUR ESTIMATED 1RM</span>
            <p className="result-exercise">{exercise}</p>

            <div className="result-number">
              {mainEstimate.toFixed(1)}
              <span>kg</span>
            </div>

            <span className="method-badge">
              {selectedExercise.label}
            </span>

            <p className="result-description">
              선택한 운동에 적용한 대표 추정 결과예요.
            </p>

            <div className="result-divider" />

            <div className="range-heading">
              <h2>전체 공식 예상 범위</h2>
              <span>6 FORMULAS</span>
            </div>

            <div className="range-number">
              {lowest.toFixed(1)} ~ {highest.toFixed(1)} kg
            </div>

            <p className="result-subtitle">
              여섯 가지 공식에서 계산된 최저값과 최고값이에요.
            </p>

<div className="share-actions">
  <button
    className="share-button share-primary"
    onClick={shareResult}
  >
    ↗ 결과 공유하기
  </button>

  <button
    className="share-button share-secondary"
    onClick={copyResult}
  >
    결과 복사
  </button>
</div>

{shareMessage && (
  <p className="share-message" role="status">
    {shareMessage}
  </p>
)}

          </section>

          <section className="formula-section">
            <div className="formula-section-heading">
              <span className="eyebrow">FORMULA COMPARISON</span>
              <h2>계산 공식 비교</h2>
              <p>동일한 운동 기록을 여섯 가지 공식으로 계산했어요.</p>
            </div>

            <div className="formula-list">
              {formulaNames.map((formula) => {
                const value = estimates[formula.key];

                return (
                  <div className="formula-card" key={formula.key}>
                    <div>
                      <h3>{formula.name}</h3>
                      <p>{formula.description}</p>
                    </div>
                    <strong>{value.toFixed(1)} kg</strong>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="result-box training-box">
            <span className="eyebrow">TRAINING REFERENCE</span>
            <h2>중량별 훈련 참고표</h2>
            <p className="result-subtitle">
              대표 예상 1RM을 기준으로 계산한 중량이에요.
            </p>

            <div className="training-list">
              {trainingWeights.map((item) => (
                <div className="training-row" key={item.percent}>
                  <span>{item.percent}</span>
                  <strong>{item.value.toFixed(1)} kg</strong>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="info-card">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2>1RM이란 무엇인가요?</h2>
        <p>
          1RM(One Repetition Maximum)은 한 번의 반복으로
          들어 올릴 수 있는 최대 중량을 뜻해요.
        </p>
        <p>
          벤치프레스에는 Mayhew, 스쿼트에는 Wathen 추정식을
          대표값으로 사용합니다. 다른 운동에는 Epley 범용
          추정식을 사용해요.
        </p>
        <p>
          여섯 가지 공식은 서로 다른 연구와 추정 방식에
          기반하므로 결과가 다를 수 있습니다. 공식별 비교값이
          실제 최대 중량의 보장 범위는 아니에요.
        </p>
        <p>
          반복 횟수가 많아질수록 예측 오차가 커질 수 있어요.
          안전한 운동 계획을 위한 참고 자료로 활용해 주세요.
        </p>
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
