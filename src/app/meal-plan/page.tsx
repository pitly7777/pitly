
"use client";

import { useMemo, useState } from "react";

type Goal = "cut" | "maintain" | "bulk";
type Style = "standard" | "budget" | "variety";
type Role = "protein" | "carbs" | "fat" | "vegetable";
type Macro = "protein" | "carbs" | "fat";

type Food = {
  id: string;
  name: string;
  role: Role;
  protein: number;
  carbs: number;
  fat: number;
  min: number;
  max: number;
  note: string;
};

type MealItem = {
  food: Food;
  grams: number;
};

type Meal = {
  id: number;
  name: string;
  items: MealItem[];
};

type Targets = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};

const foodList: Food[] = [
  { id: "chicken", name: "닭가슴살", role: "protein", protein: 31, carbs: 0, fat: 3.6, min: 80, max: 220, note: "조리 후 중량" },
  { id: "beef", name: "소고기 우둔살", role: "protein", protein: 21, carbs: 0, fat: 5, min: 100, max: 220, note: "생고기 중량" },
  { id: "pork", name: "돼지고기 안심", role: "protein", protein: 22, carbs: 0, fat: 3.5, min: 100, max: 220, note: "생고기 중량" },
  { id: "salmon", name: "연어", role: "protein", protein: 20, carbs: 0, fat: 13, min: 100, max: 200, note: "생고기 중량" },
  { id: "tuna", name: "참치", role: "protein", protein: 25, carbs: 0, fat: 1, min: 80, max: 180, note: "물기 제거 후" },
  { id: "egg", name: "계란", role: "protein", protein: 13, carbs: 1.1, fat: 11, min: 100, max: 200, note: "껍질 제외 중량" },
  { id: "tofu", name: "두부", role: "protein", protein: 9, carbs: 2, fat: 5, min: 150, max: 250, note: "제품 중량" },
  { id: "shrimp", name: "새우", role: "protein", protein: 24, carbs: 0.2, fat: 0.3, min: 100, max: 200, note: "껍질 제거 후" },
  { id: "greek", name: "그릭요거트", role: "protein", protein: 10, carbs: 4, fat: 3, min: 150, max: 250, note: "제품 중량" },

  { id: "rice", name: "흰쌀밥", role: "carbs", protein: 2.7, carbs: 33, fat: 0.3, min: 100, max: 350, note: "조리 후 중량" },
  { id: "brown-rice", name: "현미밥", role: "carbs", protein: 2.6, carbs: 25, fat: 1, min: 100, max: 350, note: "조리 후 중량" },
  { id: "sweet-potato", name: "고구마", role: "carbs", protein: 1.4, carbs: 27, fat: 0.1, min: 100, max: 350, note: "찐 후 중량" },
  { id: "potato", name: "감자", role: "carbs", protein: 2, carbs: 20, fat: 0.1, min: 120, max: 350, note: "삶은 후 중량" },
  { id: "oatmeal", name: "오트밀", role: "carbs", protein: 13, carbs: 67, fat: 7, min: 30, max: 100, note: "건조 중량" },
  { id: "pasta", name: "통밀 파스타", role: "carbs", protein: 5.5, carbs: 27, fat: 1, min: 100, max: 250, note: "삶은 후 중량" },
  { id: "bread", name: "통밀빵", role: "carbs", protein: 9, carbs: 43, fat: 4, min: 50, max: 150, note: "제품 중량" },
  { id: "banana", name: "바나나", role: "carbs", protein: 1.1, carbs: 23, fat: 0.3, min: 80, max: 180, note: "껍질 제외 중량" },

  { id: "almond", name: "아몬드", role: "fat", protein: 21, carbs: 22, fat: 50, min: 5, max: 20, note: "제품 중량" },
  { id: "walnut", name: "호두", role: "fat", protein: 15, carbs: 14, fat: 65, min: 5, max: 15, note: "제품 중량" },
  { id: "olive", name: "올리브유", role: "fat", protein: 0, carbs: 0, fat: 100, min: 3, max: 12, note: "제품 중량" },
  { id: "avocado", name: "아보카도", role: "fat", protein: 2, carbs: 9, fat: 15, min: 30, max: 80, note: "과육 중량" },

  { id: "broccoli", name: "브로콜리", role: "vegetable", protein: 3, carbs: 7, fat: 0.4, min: 100, max: 180, note: "조리 후 중량" },
  { id: "spinach", name: "시금치", role: "vegetable", protein: 3, carbs: 4, fat: 0.4, min: 80, max: 150, note: "조리 후 중량" },
  { id: "cabbage", name: "양배추", role: "vegetable", protein: 1.3, carbs: 6, fat: 0.1, min: 100, max: 180, note: "생식 중량" },
  { id: "mushroom", name: "버섯", role: "vegetable", protein: 3, carbs: 3, fat: 0.3, min: 80, max: 150, note: "조리 전 중량" },
  { id: "tomato", name: "토마토", role: "vegetable", protein: 0.9, carbs: 3.9, fat: 0.2, min: 100, max: 180, note: "생식 중량" },
];

const food = (id: string) => foodList.find((item) => item.id === id)!;

const mealTemplates: Record<Style, Record<number, string[][]>> = {
  standard: {
    3: [
      ["egg", "oatmeal", "tomato", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["beef", "sweet-potato", "mushroom", "walnut"],
    ],
    4: [
      ["egg", "oatmeal", "tomato", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["greek", "banana", "tomato", "walnut"],
      ["beef", "rice", "mushroom", "olive"],
    ],
    5: [
      ["egg", "oatmeal", "tomato", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["greek", "banana", "tomato", "walnut"],
      ["beef", "rice", "mushroom", "olive"],
      ["tuna", "potato", "spinach", "avocado"],
    ],
  },
  budget: {
    3: [
      ["egg", "rice", "cabbage", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["tofu", "potato", "spinach", "walnut"],
    ],
    4: [
      ["egg", "rice", "cabbage", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["greek", "banana", "tomato", "walnut"],
      ["tofu", "rice", "spinach", "olive"],
    ],
    5: [
      ["egg", "rice", "cabbage", "almond"],
      ["chicken", "rice", "broccoli", "olive"],
      ["greek", "banana", "tomato", "walnut"],
      ["tofu", "rice", "spinach", "olive"],
      ["tuna", "potato", "cabbage", "avocado"],
    ],
  },
  variety: {
    3: [
      ["greek", "oatmeal", "tomato", "walnut"],
      ["salmon", "brown-rice", "broccoli", "olive"],
      ["beef", "pasta", "mushroom", "avocado"],
    ],
    4: [
      ["greek", "oatmeal", "tomato", "walnut"],
      ["salmon", "brown-rice", "broccoli", "olive"],
      ["tuna", "bread", "tomato", "avocado"],
      ["shrimp", "sweet-potato", "spinach", "almond"],
    ],
    5: [
      ["greek", "oatmeal", "tomato", "walnut"],
      ["salmon", "brown-rice", "broccoli", "olive"],
      ["tuna", "bread", "tomato", "avocado"],
      ["beef", "pasta", "mushroom", "olive"],
      ["shrimp", "sweet-potato", "spinach", "almond"],
    ],
  },
};

const mealNames: Record<number, string[]> = {
  3: ["아침", "점심", "저녁"],
  4: ["아침", "점심", "간식", "저녁"],
  5: ["아침", "점심", "간식", "저녁", "추가 식사"],
};

const ratios: Record<number, number[]> = {
  3: [0.3, 0.4, 0.3],
  4: [0.25, 0.35, 0.1, 0.3],
  5: [0.2, 0.3, 0.1, 0.25, 0.15],
};

function nutrition(item: MealItem) {
  const factor = item.grams / 100;
  const protein = item.food.protein * factor;
  const carbs = item.food.carbs * factor;
  const fat = item.food.fat * factor;

  return {
    protein,
    carbs,
    fat,
    calories: protein * 4 + carbs * 4 + fat * 9,
  };
}

function totalNutrition(meals: Meal[]) {
  return meals.reduce(
    (total, meal) => {
      meal.items.forEach((item) => {
        const value = nutrition(item);
        total.protein += value.protein;
        total.carbs += value.carbs;
        total.fat += value.fat;
        total.calories += value.calories;
      });
      return total;
    },
    { protein: 0, carbs: 0, fat: 0, calories: 0 }
  );
}

function score(meals: Meal[], target: Targets) {
  const total = totalNutrition(meals);

  const pError = (total.protein - target.protein) / Math.max(target.protein, 1);
  const cError = (total.carbs - target.carbs) / Math.max(target.carbs, 1);
  const fError = (total.fat - target.fat) / Math.max(target.fat, 1);
  const kError = (total.calories - target.calories) / Math.max(target.calories, 1);

  return pError ** 2 * 2.5 + cError ** 2 * 2 + fError ** 2 * 1.5 + kError ** 2 * 3;
}

function optimizeMeals(meals: Meal[], target: Targets) {
  const result = meals.map((meal) => ({
    ...meal,
    items: meal.items.map((item) => ({ ...item })),
  }));

  // 음식별 현실적인 중량 범위 안에서 5g 단위로 조정한다.
  for (let pass = 0; pass < 5; pass++) {
    for (let mealIndex = 0; mealIndex < result.length; mealIndex++) {
      for (let itemIndex = 0; itemIndex < result[mealIndex].items.length; itemIndex++) {
        const item = result[mealIndex].items[itemIndex];
        const original = item.grams;
        let bestGrams = original;
        let bestScore = score(result, target);

        for (let grams = item.food.min; grams <= item.food.max; grams += 5) {
          result[mealIndex].items[itemIndex].grams = grams;
          const candidateScore = score(result, target);

          if (candidateScore < bestScore) {
            bestScore = candidateScore;
            bestGrams = grams;
          }
        }

        result[mealIndex].items[itemIndex].grams = bestGrams;
      }
    }
  }

  return result;
}

function makePlan(style: Style, count: number, target: Targets): Meal[] {
  const templates = mealTemplates[style][count];
  const mealRatio = ratios[count];

  const meals = templates.map((template, index) => {
    const items = template.map((id) => {
      const selected = food(id);
      const initial = selected.min;

      return {
        food: selected,
        grams: initial,
      };
    });

    return {
      id: index,
      name: mealNames[count][index],
      items,
    };
  });

  // 최적화 목표를 끼니별로 나눠 초기 중량을 배치한다.
  meals.forEach((meal, index) => {
    const ratio = mealRatio[index];

    meal.items.forEach((item) => {
      if (item.food.role === "protein") {
        const targetProtein = target.protein * ratio;
        item.grams = Math.max(
          item.food.min,
          Math.min(item.food.max, (targetProtein / item.food.protein) * 100)
        );
      }

      if (item.food.role === "carbs") {
        const targetCarbs = target.carbs * ratio;
        item.grams = Math.max(
          item.food.min,
          Math.min(item.food.max, (targetCarbs / Math.max(item.food.carbs, 0.1)) * 100)
        );
      }

      if (item.food.role === "vegetable") {
        item.grams = item.food.min;
      }

      if (item.food.role === "fat") {
        item.grams = item.food.min;
      }

      item.grams = Math.round(item.grams / 5) * 5;
    });
  });

  return optimizeMeals(meals, target);
}

function round(value: number) {
  return Math.round(value);
}

function round5(value: number) {
  return Math.round(value / 5) * 5;
}

export default function MealPlanPage() {
  const [weight, setWeight] = useState("80");
  const [calories, setCalories] = useState("2500");
  const [goal, setGoal] = useState<Goal>("cut");
  const [style, setStyle] = useState<Style>("standard");
  const [mealCount, setMealCount] = useState("4");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [generated, setGenerated] = useState(false);

    const weightValue = Math.max(30, Math.min(250, Number(weight) || 80));
  const calorieValue = Math.max(800, Math.min(8000, Number(calories) || 2500));

  // 유지 기준 칼로리에서 목표별 열량을 조정한다.
  const calorieAdjustment =
    goal === "cut" ? -400 : goal === "bulk" ? 250 : 0;

  const targetCalories = calorieValue + calorieAdjustment;

  // 감량과 증량은 2.0g/kg, 유지는 1.8g/kg
  const proteinTarget = weightValue * (goal === "maintain" ? 1.8 : 2.0);

  const fatTarget = Math.max(
    weightValue * 0.6,
    (targetCalories * 0.25) / 9
  );

  const carbTarget = Math.max(
    0,
    (targetCalories - proteinTarget * 4 - fatTarget * 9) / 4
  );

  const targets: Targets = {
    calories: targetCalories,
    protein: proteinTarget,
    carbs: carbTarget,
    fat: fatTarget,
  };

  const totals = useMemo(() => totalNutrition(meals), [meals]);

  function generate() {
    const next = makePlan(style, Number(mealCount), targets);
    setMeals(next);
    setGenerated(true);
  }

  function swapFood(mealIndex: number, itemIndex: number) {
    setMeals((current) => {
      const changed = current.map((meal) => ({
        ...meal,
        items: meal.items.map((item) => ({ ...item })),
      }));

      const old = changed[mealIndex].items[itemIndex];
      const alternatives = foodList.filter(
        (candidate) => candidate.role === old.food.role && candidate.id !== old.food.id
      );

      if (!alternatives.length) return current;

      // 같은 역할의 식품 중 현재 영양소와 가장 가까운 대체 식품을 찾는다.
      const oldNutrition = nutrition(old);
      const primary: Macro =
        old.food.role === "protein"
          ? "protein"
          : old.food.role === "carbs"
            ? "carbs"
            : "fat";

      let bestFood = alternatives[0];
      let bestGrams = bestFood.min;
      let bestDifference = Number.POSITIVE_INFINITY;

      alternatives.forEach((candidate) => {
        const density = candidate[primary];
        const grams = density > 0
          ? Math.max(candidate.min, Math.min(candidate.max, round5((oldNutrition[primary] / density) * 100)))
          : candidate.min;

        const candidateNutrition = nutrition({ food: candidate, grams });
        const difference =
          Math.abs(candidateNutrition.calories - oldNutrition.calories) / Math.max(oldNutrition.calories, 1) +
          Math.abs(candidateNutrition.protein - oldNutrition.protein) / Math.max(oldNutrition.protein, 1) +
          Math.abs(candidateNutrition.carbs - oldNutrition.carbs) / Math.max(oldNutrition.carbs, 1) +
          Math.abs(candidateNutrition.fat - oldNutrition.fat) / Math.max(oldNutrition.fat, 1);

        if (difference < bestDifference) {
          bestDifference = difference;
          bestFood = candidate;
          bestGrams = grams;
        }
      });

      changed[mealIndex].items[itemIndex] = {
        food: bestFood,
        grams: bestGrams,
      };

      return optimizeMeals(changed, targets);
    });
  }

  const shoppingList = useMemo(() => {
    const list = new Map<string, { food: Food; grams: number }>();

    meals.forEach((meal) => {
      meal.items.forEach((item) => {
        const current = list.get(item.food.id);
        if (current) {
          current.grams += item.grams;
        } else {
          list.set(item.food.id, { food: item.food, grams: item.grams });
        }
      });
    });

    return Array.from(list.values());
  }, [meals]);

    const calorieDifference = totals.calories - targetCalories;
  const percentDifference =
    Math.abs(calorieDifference) / targetCalories * 100;

  const pPercent = proteinTarget > 0 ? totals.protein / proteinTarget * 100 : 0;
  const cPercent = carbTarget > 0 ? totals.carbs / carbTarget * 100 : 0;
  const fPercent = fatTarget > 0 ? totals.fat / fatTarget * 100 : 0;

  return (
    <main className="site-shell meal-plan-page">
      <header className="topbar">
        <a href="/" className="brand">pitly<span>.</span></a>
        <span className="brand-caption">YOUR FITNESS COMPANION</span>
        <a href="/" className="meal-home-link">홈으로 ↗</a>
      </header>

      <section className="meal-hero">
        <span className="meal-eyebrow">PITLY MEAL PLAN</span>
        <h1>몸을 만드는 식단,<br /><span>나에게 맞게.</span></h1>
        <p>운동 목표와 체중에 맞춰<br />현실적인 보디빌딩 식단을 구성해 보세요.</p>
      </section>

      <section className="meal-input-card">
        <div className="meal-section-title">
          <span>01</span>
          <div><h2>나의 신체 정보</h2><p>식단 구성의 기준을 입력해 주세요.</p></div>
        </div>

        <div className="meal-form-grid">
          <label className="meal-field">
            <span>현재 체중 (kg)</span>
            <input type="number" min="30" max="250" value={weight} onChange={(e) => setWeight(e.target.value)} />
          </label>
          <label className="meal-field">
            <span>유지 기준 하루 칼로리 (kcal)</span>
            <input type="number" min="800" max="8000" value={calories} onChange={(e) => setCalories(e.target.value)} />
          </label>
        </div>

        <div className="meal-section-title meal-subtitle">
          <span>02</span>
          <div><h2>운동 목표</h2><p>현재 집중하고 있는 목표를 선택해 주세요.</p></div>
        </div>

        <div className="meal-goal-options">
          <button type="button" className={goal === "cut" ? "meal-goal active" : "meal-goal"} onClick={() => setGoal("cut")}><strong>감량</strong><span>체지방 관리</span></button>
          <button type="button" className={goal === "maintain" ? "meal-goal active" : "meal-goal"} onClick={() => setGoal("maintain")}><strong>유지</strong><span>현재 체형 유지</span></button>
          <button type="button" className={goal === "bulk" ? "meal-goal active" : "meal-goal"} onClick={() => setGoal("bulk")}><strong>증량</strong><span>근육량 증가</span></button>
        </div>

        <div className="meal-section-title meal-subtitle">
          <span>03</span>
          <div><h2>식단 스타일</h2><p>선호하는 식재료와 구성 방식을 선택해 주세요.</p></div>
        </div>

        <div className="meal-goal-options">
          <button type="button" className={style === "standard" ? "meal-goal active" : "meal-goal"} onClick={() => setStyle("standard")}><strong>기본형</strong><span>밥과 고기 중심</span></button>
          <button type="button" className={style === "budget" ? "meal-goal active" : "meal-goal"} onClick={() => setStyle("budget")}><strong>가성비형</strong><span>경제적인 식재료</span></button>
          <button type="button" className={style === "variety" ? "meal-goal active" : "meal-goal"} onClick={() => setStyle("variety")}><strong>다양한 식단</strong><span>여러 식재료 활용</span></button>
        </div>

        <label className="meal-field meal-count-field">
          <span>하루 식사 횟수</span>
          <select value={mealCount} onChange={(e) => setMealCount(e.target.value)}>
            <option value="3">3끼</option>
            <option value="4">4끼</option>
            <option value="5">5끼</option>
          </select>
        </label>

        <div className="meal-target-preview">
          <div><span>단백질 목표</span><strong>{round(proteinTarget)}g</strong></div>
          <div><span>탄수화물 목표</span><strong>{round(carbTarget)}g</strong></div>
          <div><span>지방 목표</span><strong>{round(fatTarget)}g</strong></div>
        </div>

        <button type="button" className="meal-generate-button" onClick={generate}>식단 생성하기 <span>↗</span></button>
        <p className="meal-form-note">모든 식품의 영양소를 합산해 목표에 가까운 식단을 계산합니다.</p>
      </section>

      {generated && (
        <>
          <section className="meal-results">
            <div className="meal-result-heading">
              <div><span className="meal-eyebrow">YOUR DAILY PLAN</span><h2>오늘의 맞춤 식단</h2></div>
              <button type="button" className="meal-regenerate" onClick={generate}>↻ 다시 만들기</button>
            </div>

            <div className="meal-total-card">
              <span>실제 식단 예상 섭취량</span>
              <strong>{round(totals.calories).toLocaleString()} kcal</strong>
              <div className="meal-total-macros">
                <div><span>단백질</span><strong>{round(totals.protein)}g</strong></div>
                <div><span>탄수화물</span><strong>{round(totals.carbs)}g</strong></div>
                <div><span>지방</span><strong>{round(totals.fat)}g</strong></div>
              </div>
              <p>목표 {targetCalories.toLocaleString()} kcal 대비 {calorieDifference > 0 ? "+" : ""}{round(calorieDifference)} kcal</p>
            </div>

            <div className="meal-total-card">
              <span>목표 영양소 달성률</span>
              <div className="meal-total-macros">
                <div><span>단백질</span><strong>{round(pPercent)}%</strong></div>
                <div><span>탄수화물</span><strong>{round(cPercent)}%</strong></div>
                <div><span>지방</span><strong>{round(fPercent)}%</strong></div>
              </div>
              <p>식품별 섭취량 제한으로 목표와 실제 값은 다를 수 있습니다.</p>
            </div>

            {percentDifference > 10 && (
              <div className="meal-disclaimer">
                <strong>목표 칼로리와 차이가 있습니다.</strong>
                <p>현재 식품 구성과 1회 섭취량 제한으로 목표에 도달하지 못했습니다. 식사 횟수나 식단 스타일을 바꾸거나 목표 칼로리를 조정해 보세요.</p>
              </div>
            )}

            {meals.map((meal, mealIndex) => {
              const mealTotal = totalNutrition([meal]);

              return (
                <article className="meal-card" key={meal.id}>
                  <div className="meal-card-heading">
                    <div><span className="meal-card-number">MEAL {String(mealIndex + 1).padStart(2, "0")}</span><h3>{meal.name}</h3></div>
                    <strong>{round(mealTotal.calories)} kcal</strong>
                  </div>

                  <div className="meal-food-list">
                    {meal.items.map((item, itemIndex) => {
                      const value = nutrition(item);

                      return (
                        <div className="meal-food-row" key={`${meal.id}-${item.food.id}`}>
                          <div className="meal-food-main">
                            <strong>{item.food.name}</strong>
                            <span>{item.grams}g · {item.food.note}</span>
                            <small>P {round(value.protein)}g · C {round(value.carbs)}g · F {round(value.fat)}g</small>
                          </div>
                          <button type="button" className="meal-swap-button" onClick={() => swapFood(mealIndex, itemIndex)}>↻ 교체</button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="meal-card-footer">
                    단백질 {round(mealTotal.protein)}g · 탄수화물 {round(mealTotal.carbs)}g · 지방 {round(mealTotal.fat)}g
                  </div>
                </article>
              );
            })}
          </section>

          <section className="meal-shopping-card">
            <span className="meal-eyebrow">SHOPPING LIST</span>
            <h2>하루 장보기 목록</h2>
            <p>하루 식단에 필요한 전체 식재료입니다.</p>
            <div className="meal-shopping-list">
              {shoppingList.map((item) => (
                <div className="meal-shopping-row" key={item.food.id}>
                  <span>{item.food.name}</span><strong>{round(item.grams)}g</strong>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="meal-disclaimer">
        <strong>식단 이용 안내</strong>
        <p>영양정보는 식품의 평균적인 영양값을 바탕으로 한 추정치입니다. 실제 제품, 조리법 및 수분 함량에 따라 차이가 발생할 수 있습니다. 식품의 중량은 각 항목에 표시된 조리 상태를 기준으로 합니다. 개인의 건강 상태에 따른 전문적인 영양 상담을 대체하지 않습니다.</p>
      </section>

      <footer className="footer">
        <a href="/" className="footer-brand">pitly.</a>
        <p>운동과 영양, 조금 더 쉽고 즐겁게.</p>
        <span className="copyright">© 2026 PITLY. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}