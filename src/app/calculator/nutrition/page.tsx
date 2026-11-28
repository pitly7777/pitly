
"use client";

import { useState } from "react";

const goals = [
  {
    value: "cut",
    label: "체지방 감량",
    description: "체지방을 줄이면서 근육 유지",
    protein: 2.0,
  },
  {
    value: "maintain",
    label: "체중 유지",
    description: "현재 체중과 신체 구성 유지",
    protein: 1.8,
  },
  {
    value: "bulk",
    label: "근육 증가",
    description: "근육 성장을 위한 에너지 확보",
    protein: 2.0,
  },
] as const;

const meals = [
  { name: "아침", ratio: 0.25 },
  { name: "점심", ratio: 0.35 },
  { name: "저녁", ratio: 0.30 },
  { name: "간식", ratio: 0.10 },
];

const foodOptions = {
  carbs: [
    { name: "흰쌀밥", amount: "210g", carbs: 65, protein: 5, fat: 1 },
    { name: "현미밥", amount: "210g", carbs: 66, protein: 5, fat: 2 },
    { name: "고구마", amount: "200g", carbs: 40, protein: 3, fat: 0 },
    { name: "바나나", amount: "중간 크기 1개", carbs: 27, protein: 1, fat: 0 },
    { name: "오트밀", amount: "50g", carbs: 33, protein: 7, fat: 4 },
    { name: "식빵", amount: "2장 약 60g", carbs: 28, protein: 6, fat: 2 },
    { name: "감자", amount: "200g", carbs: 34, protein: 4, fat: 0 },
    { name: "통밀 파스타", amount: "조리 후 150g", carbs: 45, protein: 8, fat: 2 },
  ],
  protein: [
    { name: "닭가슴살", amount: "100g", carbs: 0, protein: 31, fat: 4 },
    { name: "계란", amount: "큰 것 2개", carbs: 1, protein: 13, fat: 10 },
    { name: "연어", amount: "100g", carbs: 0, protein: 20, fat: 13 },
    { name: "소고기 우둔살", amount: "100g", carbs: 0, protein: 22, fat: 5 },
    { name: "두부", amount: "150g", carbs: 3, protein: 12, fat: 8 },
    { name: "참치 통조림", amount: "물기 제거 100g", carbs: 0, protein: 25, fat: 1 },
    { name: "그릭요거트", amount: "무가당 150g", carbs: 6, protein: 15, fat: 4 },
    { name: "새우", amount: "100g", carbs: 0, protein: 24, fat: 1 },
  ],
  fats: [
    { name: "아몬드", amount: "30g", carbs: 6, protein: 6, fat: 15 },
    { name: "호두", amount: "30g", carbs: 4, protein: 5, fat: 20 },
    { name: "올리브유", amount: "1큰술 약 14g", carbs: 0, protein: 0, fat: 14 },
    { name: "아보카도", amount: "100g", carbs: 9, protein: 2, fat: 15 },
    { name: "땅콩버터", amount: "30g", carbs: 6, protein: 8, fat: 16 },
    { name: "치즈", amount: "체다 30g", carbs: 1, protein: 7, fat: 10 },
    { name: "캐슈넛", amount: "30g", carbs: 9, protein: 5, fat: 13 },
    { name: "참기름", amount: "1큰술 약 14g", carbs: 0, protein: 0, fat: 14 },
  ],
};
export default function NutritionPage() {
  const [weight, setWeight] = useState("80");
  const [calories, setCalories] = useState("2500");
  const [goal, setGoal] = useState("maintain");
  const [calculated, setCalculated] = useState(false);
  const [error, setError] = useState("");

const [selectedMacro, setSelectedMacro] = useState<
  "carbs" | "protein" | "fats" | null
>(null);

const [selectedFoods, setSelectedFoods] = useState<
  {
    name: string;
    amount: string;
    quantity: number;
    carbs: number;
    protein: number;
    fat: number;
  }[]
>([]);


function addFood(food: (typeof foodOptions)["carbs"][number]) {
  setSelectedFoods((current) => [
    ...current,
    { ...food, quantity: 1 },
  ]);
}


function removeFood(index: number) {
  setSelectedFoods((current) =>
    current.filter((_, i) => i !== index)
  );
}

function updateFoodQuantity(index: number, change: number) {
  setSelectedFoods((current) =>
    current.map((food, i) =>
      i === index
        ? {
            ...food,
            quantity: Math.max(1, food.quantity + change),
          }
        : food
    )
  );
}


const selectedFoodTotals = selectedFoods.reduce(
  (total, food) => ({
    carbs: total.carbs + food.carbs * food.quantity,
    protein: total.protein + food.protein * food.quantity,
    fat: total.fat + food.fat * food.quantity,
  }),
  { carbs: 0, protein: 0, fat: 0 }
);



    const weightValue = Number(weight);
  const calorieValue = Number(calories);

  const selectedGoal =
    goals.find((item) => item.value === goal) ?? goals[1];

  const calorieAdjustment =
    goal === "cut" ? -400 : goal === "bulk" ? 250 : 0;

  const targetCalories = calorieValue + calorieAdjustment;

  const validInput =
    weight.trim() !== "" &&
    calories.trim() !== "" &&
    Number.isFinite(weightValue) &&
    Number.isFinite(calorieValue) &&
    weightValue > 0 &&
    weightValue <= 400 &&
    targetCalories >= 500 &&
    targetCalories <= 10000;

  const protein = Math.round(weightValue * selectedGoal.protein);

  const fat = Math.round(
    (targetCalories * 0.25) / 9
  );

  const carbs = Math.max(
    0,
    Math.round(
      (targetCalories - protein * 4 - fat * 9) / 4
    )
  );

  const actualCalories = carbs * 4 + protein * 4 + fat * 9;

  const proteinCalories = protein * 4;
  const carbCalories = carbs * 4;
  const fatCalories = fat * 9;

  const macroPercentages = [
    {
      name: "탄수화물",
      grams: carbs,
      calories: carbCalories,
      percent: actualCalories > 0
        ? (carbCalories / actualCalories) * 100
        : 0,
      color: "#9B83C7",
    },
    {
      name: "단백질",
      grams: protein,
      calories: proteinCalories,
      percent: actualCalories > 0
        ? (proteinCalories / actualCalories) * 100
        : 0,
      color: "#6D5799",
    },
    {
      name: "지방",
      grams: fat,
      calories: fatCalories,
      percent: actualCalories > 0
        ? (fatCalories / actualCalories) * 100
        : 0,
      color: "#C5B4E2",
    },
  ];

  function calculate() {
    if (!validInput) {
      setError(
        "체중은 0보다 크게, 칼로리는 500~10,000kcal 사이로 입력해 주세요."
      );
      setCalculated(false);
      return;
    }

    if (carbs < 0) {
      setError(
        "현재 칼로리로는 설정한 단백질과 지방 목표를 충족하기 어려워요. 목표 칼로리를 높여 주세요."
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

  return (
    <main className="site-shell nutrition-page">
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
        <span className="eyebrow">PITLY NUTRITION TOOLS</span>
        <h1>
          나에게 맞는
          <br />
          <span>영양소를 찾아보세요.</span>
        </h1>
        <p>
          하루 목표 칼로리와 체중을 입력하면
          <br />
          영양소 섭취량과 식사별 배분을 계산해 드려요.
        </p>
      </div>

      <section className="calculator-box">
        <div className="form-group">
          <label htmlFor="nutrition-weight">현재 체중</label>
          <div className="input-with-unit">
            <input
              id="nutrition-weight"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.1"
              value={weight}
              onChange={(e) => {
                setWeight(e.target.value);
                resetResult();
              }}
            />
            <span>kg</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="nutrition-calories">
            하루 목표 칼로리
          </label>
          <div className="input-with-unit">
            <input
              id="nutrition-calories"
              type="number"
              inputMode="numeric"
              min="500"
              max="10000"
              value={calories}
              onChange={(e) => {
                setCalories(e.target.value);
                resetResult();
              }}
            />
            <span>kcal</span>
          </div>
        </div>

        <div className="form-group">
          <label>운동 및 체중 관리 목표</label>
          <div className="nutrition-goals">
            {goals.map((item) => (
              <button
                type="button"
                key={item.value}
                className={`nutrition-goal-button ${
                  goal === item.value ? "selected" : ""
                }`}
                onClick={() => {
                  setGoal(item.value);
                  resetResult();
                }}
              >
                <strong>{item.label}</strong>
                <span>{item.description}</span>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="calculator-error" role="alert">
            {error}
          </p>
        )}

        <button className="calculate-button" onClick={calculate}>
          나의 영양소 계산하기 <span>↗</span>
        </button>
      </section>

      {calculated && (
        <>
          <section className="result-box nutrition-result">
            <span className="eyebrow">YOUR DAILY MACROS</span>
            <h2>하루 영양소 목표</h2>

            <div className="nutrition-total">
              {targetCalories.toLocaleString("ko-KR")}
              <span>kcal</span>
            </div>

            <p className="result-subtitle">
              {selectedGoal.label} 목표 기준
            </p>

            <div className="macro-bars">
              {macroPercentages.map((macro) => (
                <div className="macro-bar-item" key={macro.name}>
                  <div className="macro-bar-heading">
                    <span>{macro.name}</span>
                    <strong>{macro.percent.toFixed(1)}%</strong>
                  </div>
                  <div className="macro-bar-track">
                    <div
                      className="macro-bar-fill"
                      style={{
                        width: `${macro.percent}%`,
                        backgroundColor: macro.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="nutrition-macro-section">
            <div className="formula-section-heading">
              <span className="eyebrow">MACRONUTRIENTS</span>
              <h2>영양소별 섭취량</h2>
              <p>하루 동안 섭취할 영양소의 목표량이에요.</p>
            </div>

            
<div className="nutrition-macro-grid">
  {macroPercentages.map((macro) => {
    const macroKey =
      macro.name === "탄수화물"
        ? "carbs"
        : macro.name === "단백질"
        ? "protein"
        : "fats";

    return (
      <button
        type="button"
        className={`nutrition-macro-card ${
          selectedMacro === macroKey ? "active" : ""
        }`}
        key={macro.name}
        onClick={() =>
          setSelectedMacro(
            selectedMacro === macroKey ? null : macroKey
          )
        }
      >
        <span>{macro.name}</span>
        <strong>{macro.grams}g</strong>
        <small>{macro.calories.toLocaleString("ko-KR")} kcal</small>
        <small>
          {selectedMacro === macroKey ? "음식 목록 닫기 ↑" : "음식 종류 보기 ↓"}
        </small>
      </button>
    );
  })}
</div>

{selectedMacro && (
  <div className="food-selector">
    <div className="food-selector-heading">
      <span className="eyebrow">FOOD SELECTOR</span>
      <h3>
        {selectedMacro === "carbs"
          ? "탄수화물 음식"
          : selectedMacro === "protein"
          ? "단백질 음식"
          : "지방 음식"}
      </h3>
      <p>음식을 선택하고 하루 식단에 담아보세요.</p>
    </div>

    <div className="food-option-list">
      {foodOptions[selectedMacro].map((food, index) => (
        <div className="food-option-card" key={`${food.name}-${index}`}>
          <div className="food-option-info">
            <strong>{food.name}</strong>
            <span>기준 섭취량: {food.amount}</span>
            <small>
              탄수화물 {food.carbs}g · 단백질 {food.protein}g · 지방 {food.fat}g
            </small>
          </div>

          <button
            type="button"
            className="food-add-button"
            onClick={() => addFood(food)}
          >
            + 담기
          </button>
        </div>
      ))}
    </div>
  </div>
)}

{selectedFoods.length > 0 && (
  <div className="selected-foods-section">
    <span className="eyebrow">MY FOOD LIST</span>
    <h3>내가 담은 음식</h3>

    <div className="selected-food-list">
      {selectedFoods.map((food, index) => (
        <div className="selected-food-card" key={`${food.name}-${index}`}>
          <div className="selected-food-info">
            <strong>{food.name}</strong>
            <span>
  섭취량: {food.amount} × {food.quantity}
</span>
            <small>
  탄수화물 {food.carbs * food.quantity}g ·
  단백질 {food.protein * food.quantity}g ·
  지방 {food.fat * food.quantity}g
</small>
          </div>

<div className="food-quantity-control">
  <button
    type="button"
    onClick={() => updateFoodQuantity(index, -1)}
    disabled={food.quantity <= 1}
  >
    −
  </button>

  <strong>{food.quantity}</strong>

  <button
    type="button"
    onClick={() => updateFoodQuantity(index, 1)}
  >
    +
  </button>
</div>

          <button
            type="button"
            className="food-remove-button"
            onClick={() => removeFood(index)}
          >
            삭제
          </button>
        </div>
      ))}
    </div>

    <div className="food-total-box">
      <h4>현재 음식 섭취 합계</h4>

      {[
        { name: "탄수화물", current: selectedFoodTotals.carbs, target: carbs },
        { name: "단백질", current: selectedFoodTotals.protein, target: protein },
        { name: "지방", current: selectedFoodTotals.fat, target: fat },
      ].map((item) => {
        const percentage =
          item.target > 0
            ? Math.min(100, (item.current / item.target) * 100)
            : 0;

        return (
          <div className="food-progress-item" key={item.name}>
            <div className="food-progress-heading">
              <strong>{item.name}</strong>
              <span>{item.current}g / {item.target}g</span>
            </div>

            <div className="food-progress-track">
              <div
                className="food-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <small>
              {item.current > item.target
                ? `${item.current - item.target}g 초과`
                : `${item.target - item.current}g 남음`}
            </small>
          </div>
        );
      })}
    </div>
  </div>
)}


          </section>

          <section className="result-box meal-plan-box">
            <span className="eyebrow">DAILY MEAL DISTRIBUTION</span>
            <h2>하루 식사별 영양소 배분</h2>
            <p className="result-subtitle">
              하루 목표량을 네 번의 식사로 나눈 예시예요.
            </p>

            <div className="meal-plan-list">
              {meals.map((meal) => (
                <div className="meal-plan-card" key={meal.name}>
                  <div className="meal-plan-heading">
                    <strong>{meal.name}</strong>
                    <span>{Math.round(targetCalories * meal.ratio)} kcal</span>
                  </div>

                  <div className="meal-plan-macros">
                    <span>
                      탄수화물 {Math.round(carbs * meal.ratio)}g
                    </span>
                    <span>
                      단백질 {Math.round(protein * meal.ratio)}g
                    </span>
                    <span>
                      지방 {Math.round(fat * meal.ratio)}g
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="info-card">
            <span className="eyebrow">CALCULATION DETAILS</span>
            <h2>계산 기준</h2>

            <div className="calorie-info-row">
              <span>체중</span>
              <strong>{weightValue}kg</strong>
            </div>
            <div className="calorie-info-row">
              <span>유지 기준 하루 칼로리</span>
             <strong>{targetCalories.toLocaleString("ko-KR")}kcal</strong>
            </div>
            <div className="calorie-info-row">
              <span>목표</span>
              <strong>{selectedGoal.label}</strong>
            </div>
            <div className="calorie-info-row">
              <span>단백질 기준</span>
              <strong>{selectedGoal.protein}g/kg</strong>
            </div>
            <div className="calorie-info-row">
              <span>계산상 총열량</span>
              <strong>{actualCalories.toLocaleString("ko-KR")}kcal</strong>
            </div>
          </section>
        </>
      )}

      <section className="info-card nutrition-guide">
        <span className="eyebrow">NUTRITION GUIDE</span>
        <h2>영양소 계산은 어떻게 하나요?</h2>
        <p>
          단백질은 체중과 목표에 따른 기준량으로 계산합니다.
          감량 목표에서는 체중 1kg당 2.0g, 유지와 근육 증가
          목표에서는 1.8g을 기본값으로 사용합니다.
        </p>
        <p>
          지방은 하루 목표 칼로리의 약 25%를 기준으로
          계산합니다. 나머지 칼로리는 탄수화물에 배분합니다.
        </p>
        <p>
          식사별 배분은 하루 총량을 25%, 35%, 30%, 10%로
          나눈 예시이며 실제 음식의 영양 성분과는 차이가
          있을 수 있습니다.
        </p>
        <p>
          개인의 건강 상태, 운동량, 식습관에 따라 필요한
          영양소는 달라질 수 있으므로 참고용으로 활용해 주세요.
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
