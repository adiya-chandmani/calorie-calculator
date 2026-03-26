'use client';

import { useMemo, useState } from 'react';

type Sex = 'male' | 'female';
type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';

const activityMap: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  'very-active': 1.9,
};

function round(value: number) {
  return Math.round(value);
}

export function CalorieCalculator() {
  const [age, setAge] = useState(28);
  const [sex, setSex] = useState<Sex>('male');
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState<Activity>('moderate');

  const results = useMemo(() => {
    const bmr = sex === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

    const maintenance = bmr * activityMap[activity];

    return {
      bmr: round(bmr),
      maintenance: round(maintenance),
      mildLoss: round(maintenance - 250),
      loss: round(maintenance - 500),
      mildGain: round(maintenance + 250),
      gain: round(maintenance + 500),
    };
  }, [activity, age, height, sex, weight]);

  return (
    <section className="calculator-card card" aria-labelledby="calculator-title">
      <h2 id="calculator-title">Calculate your daily calories</h2>
      <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
        Estimates use the Mifflin-St Jeor equation for BMR and a standard activity multiplier for TDEE.
      </p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="age">Age</label>
          <input id="age" type="number" min="15" max="100" value={age} onChange={(e) => setAge(Number(e.target.value) || 0)} />
        </div>
        <div className="field">
          <label htmlFor="sex">Sex</label>
          <select id="sex" value={sex} onChange={(e) => setSex(e.target.value as Sex)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="height">Height (cm)</label>
          <input id="height" type="number" min="120" max="230" value={height} onChange={(e) => setHeight(Number(e.target.value) || 0)} />
        </div>
        <div className="field">
          <label htmlFor="weight">Weight (kg)</label>
          <input id="weight" type="number" min="30" max="300" value={weight} onChange={(e) => setWeight(Number(e.target.value) || 0)} />
        </div>
        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="activity">Activity level</label>
          <select id="activity" value={activity} onChange={(e) => setActivity(e.target.value as Activity)}>
            <option value="sedentary">Sedentary - little or no exercise</option>
            <option value="light">Light - 1 to 3 days per week</option>
            <option value="moderate">Moderate - 3 to 5 days per week</option>
            <option value="active">Active - 6 to 7 days per week</option>
            <option value="very-active">Very active - hard exercise or physical job</option>
          </select>
        </div>
      </div>
      <div className="results" aria-live="polite">
        <div className="result-row"><span>BMR</span><strong>{results.bmr} kcal/day</strong></div>
        <div className="result-row"><span>Maintenance calories</span><strong>{results.maintenance} kcal/day</strong></div>
        <div className="result-row"><span>Mild weight loss</span><strong>{results.mildLoss} kcal/day</strong></div>
        <div className="result-row"><span>Weight loss</span><strong>{results.loss} kcal/day</strong></div>
        <div className="result-row"><span>Mild weight gain</span><strong>{results.mildGain} kcal/day</strong></div>
        <div className="result-row"><span>Weight gain</span><strong>{results.gain} kcal/day</strong></div>
      </div>
      <div className="callout" style={{ marginTop: '1rem' }}>
        These results are estimates, not medical advice. Pregnancy, body composition, medications, and health conditions can change calorie needs.
      </div>
    </section>
  );
}
