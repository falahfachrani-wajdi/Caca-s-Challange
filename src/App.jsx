import { useState, useEffect } from "react";

// ── Design tokens ──────────────────────────────────────────────────────────
// Palette: deep navy bg, electric teal accent, warm amber for calories,
// coral for warnings, muted slate for secondary text
const C = {
  bg: "#0D1117",
  surface: "#161B22",
  card: "#1C2330",
  border: "#30363D",
  teal: "#00C9B1",
  tealDim: "#00C9B122",
  amber: "#F0A500",
  amberDim: "#F0A50022",
  coral: "#FF6B6B",
  coralDim: "#FF6B6B22",
  purple: "#A78BFA",
  purpleDim: "#A78BFA22",
  green: "#3FB950",
  text: "#E6EDF3",
  sub: "#8B949E",
  faint: "#21262D",
};

// ── Static data ────────────────────────────────────────────────────────────
const EXERCISE_TYPES = [
  { id: "lari", label: "Lari / Jogging", icon: "🏃", met: 8 },
  { id: "bersepeda", label: "Bersepeda", icon: "🚴", met: 7 },
  { id: "renang", label: "Renang", icon: "🏊", met: 8 },
  { id: "gym", label: "Gym / Weight Training", icon: "🏋️", met: 6 },
  { id: "yoga", label: "Yoga / Pilates", icon: "🧘", met: 3 },
  { id: "hiit", label: "HIIT", icon: "⚡", met: 10 },
  { id: "jalan", label: "Jalan Kaki", icon: "🚶", met: 3.5 },
  { id: "badminton", label: "Badminton", icon: "🏸", met: 5.5 },
  { id: "tennis", label: "Tennis", icon: "🎾", met: 7 },
  { id: "basket", label: "Basket", icon: "🏀", met: 6.5 },
  { id: "zumba", label: "Zumba / Dance", icon: "💃", met: 6 },
  { id: "plank", label: "Core / Plank", icon: "🔥", met: 4 },
];

const MEAL_SLOTS = [
  { id: "sarapan", label: "Sarapan", icon: "☀️", time: "07:00" },
  { id: "snack_pagi", label: "Snack Pagi", icon: "🍎", time: "10:00" },
  { id: "makan_siang", label: "Makan Siang", icon: "🍱", time: "12:30" },
  { id: "snack_sore", label: "Snack Sore", icon: "🫐", time: "15:30" },
  { id: "makan_malam", label: "Makan Malam", icon: "🌙", time: "19:00" },
  { id: "ngopi_jajan", label: "Ngopi & Jajan Manis", icon: "☕", time: "Kapan saja" },
];

const FOOD_PRESETS = [
  { name: "Nasi Putih (1 porsi)", cal: 200, protein: 4, carb: 44, fat: 0, sugar: 0 },
  { name: "Nasi Merah (1 porsi)", cal: 180, protein: 4, carb: 38, fat: 1, sugar: 0 },
  { name: "Dada Ayam Rebus", cal: 165, protein: 31, carb: 0, fat: 4, sugar: 0 },
  { name: "Telur Rebus", cal: 78, protein: 6, carb: 1, fat: 5, sugar: 0 },
  { name: "Tempe Goreng", cal: 200, protein: 14, carb: 10, fat: 11, sugar: 1 },
  { name: "Tahu Kukus", cal: 80, protein: 9, carb: 2, fat: 4, sugar: 0 },
  { name: "Sayur Bayam", cal: 25, protein: 3, carb: 4, fat: 0, sugar: 0 },
  { name: "Oatmeal", cal: 150, protein: 5, carb: 27, fat: 3, sugar: 1 },
  { name: "Roti Gandum (2 lembar)", cal: 160, protein: 8, carb: 30, fat: 2, sugar: 3 },
  { name: "Pisang", cal: 90, protein: 1, carb: 23, fat: 0, sugar: 12 },
  { name: "Apel", cal: 80, protein: 0, carb: 21, fat: 0, sugar: 16 },
  { name: "Susu Skim 250ml", cal: 85, protein: 8, carb: 12, fat: 0, sugar: 12 },
  { name: "Alpukat (½ buah)", cal: 120, protein: 2, carb: 6, fat: 11, sugar: 0 },
  { name: "Salad Sayur", cal: 50, protein: 2, carb: 8, fat: 1, sugar: 3 },
  { name: "Mie Ayam (1 porsi)", cal: 450, protein: 18, carb: 60, fat: 14, sugar: 4 },
  { name: "Nasi Goreng (1 porsi)", cal: 380, protein: 12, carb: 55, fat: 12, sugar: 2 },
  { name: "Gado-Gado", cal: 320, protein: 14, carb: 30, fat: 16, sugar: 8 },
  { name: "Soto Ayam", cal: 250, protein: 20, carb: 20, fat: 8, sugar: 2 },
  { name: "Smoothie Buah", cal: 180, protein: 3, carb: 40, fat: 1, sugar: 30 },
  { name: "Teh Manis", cal: 60, protein: 0, carb: 15, fat: 0, sugar: 15 },
  { name: "Air Putih", cal: 0, protein: 0, carb: 0, fat: 0, sugar: 0 },
  // ── Kopi ──
  { name: "☕ Americano (tanpa gula)", cal: 5, protein: 0, carb: 1, fat: 0, sugar: 0 },
  { name: "☕ Espresso", cal: 5, protein: 0, carb: 1, fat: 0, sugar: 0 },
  { name: "☕ Black Coffee", cal: 5, protein: 0, carb: 1, fat: 0, sugar: 0 },
  { name: "☕ Kopi Tubruk", cal: 10, protein: 0, carb: 2, fat: 0, sugar: 0 },
  { name: "☕ Cappuccino", cal: 80, protein: 4, carb: 8, fat: 3, sugar: 7 },
  { name: "☕ Latte", cal: 120, protein: 6, carb: 12, fat: 5, sugar: 10 },
  { name: "☕ Flat White", cal: 100, protein: 5, carb: 10, fat: 4, sugar: 8 },
  { name: "☕ Macchiato", cal: 50, protein: 2, carb: 5, fat: 2, sugar: 4 },
  { name: "☕ Kopi Susu Gula Aren", cal: 180, protein: 3, carb: 30, fat: 5, sugar: 25 },
  { name: "☕ Kopi Susu Kekinian", cal: 200, protein: 3, carb: 35, fat: 5, sugar: 28 },
  { name: "☕ Vietnamese Iced Coffee", cal: 160, protein: 2, carb: 28, fat: 4, sugar: 24 },
  { name: "☕ Mocha", cal: 220, protein: 5, carb: 35, fat: 7, sugar: 30 },
  { name: "☕ Frappuccino", cal: 280, protein: 4, carb: 50, fat: 8, sugar: 45 },
  { name: "☕ Matcha Latte", cal: 150, protein: 4, carb: 22, fat: 5, sugar: 18 },
  { name: "☕ Kopi Instan (1 sachet)", cal: 50, protein: 1, carb: 9, fat: 1, sugar: 8 },
  // ── Jajan Manis ──
  { name: "🍰 Croissant", cal: 240, protein: 5, carb: 28, fat: 12, sugar: 6 },
  { name: "🍰 Roti Coklat", cal: 200, protein: 4, carb: 30, fat: 7, sugar: 15 },
  { name: "🧇 Waffle", cal: 270, protein: 6, carb: 38, fat: 11, sugar: 12 },
  { name: "🍩 Donat", cal: 300, protein: 4, carb: 40, fat: 14, sugar: 18 },
  { name: "🧁 Muffin", cal: 340, protein: 5, carb: 48, fat: 15, sugar: 28 },
  { name: "🍫 Coklat Batang", cal: 150, protein: 2, carb: 18, fat: 9, sugar: 16 },
  { name: "🍮 Pudding", cal: 120, protein: 3, carb: 22, fat: 3, sugar: 18 },
  { name: "🧃 Boba / Milk Tea", cal: 280, protein: 2, carb: 58, fat: 3, sugar: 50 },
  { name: "🍦 Es Krim (1 scoop)", cal: 140, protein: 2, carb: 18, fat: 7, sugar: 14 },
  { name: "🥐 Pain au Chocolat", cal: 260, protein: 5, carb: 32, fat: 13, sugar: 10 },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const today = () => new Date().toISOString().split("T")[0];
const todayLabel = () =>
  new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const macroType = (f) => {
  const total = f.protein + f.carb + f.fat + f.sugar + 0.01;
  const pPct = f.protein / total;
  const cPct = (f.carb + f.sugar) / total;
  const sPct = f.sugar / total;
  if (sPct > 0.35) return { label: "Manis 🍬", color: C.coral };
  if (pPct > 0.45) return { label: "Protein 💪", color: C.teal };
  if (cPct > 0.55) return { label: "Karbohidrat 🌾", color: C.amber };
  return { label: "Seimbang ⚖️", color: C.green };
};

const calcBMI = (w) => {
  const h = 1.7; // assume 170cm
  return (w / (h * h)).toFixed(1);
};

const bmiLabel = (bmi) => {
  if (bmi < 18.5) return { label: "Kurus", color: C.purple };
  if (bmi < 25) return { label: "Normal", color: C.green };
  if (bmi < 30) return { label: "Overweight", color: C.amber };
  return { label: "Obesitas", color: C.coral };
};

const calBurn = (met, mins, weight) => Math.round((met * weight * (mins / 60)));

const progressDays = (start, end) => {
  const s = new Date(start), e = new Date(end);
  const total = (e - s) / 86400000;
  const done = (new Date() - s) / 86400000;
  return Math.min(100, Math.max(0, (done / total) * 100)).toFixed(0);
};

// ── Storage helpers ────────────────────────────────────────────────────────
const load = (k, def) => {
  try {
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : def;
  } catch { return def; }
};
const save = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
};

// ══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [weights, setWeights] = useState(() => load("wt_weights", [
    { date: "2026-06-20", value: 63 },
  ]));
  const [exercises, setExercises] = useState(() => load("wt_exercises", []));
  const [meals, setMeals] = useState(() => load("wt_meals", {}));
  const [newWeight, setNewWeight] = useState("");
  const [weightDate, setWeightDate] = useState(today());
  const [exForm, setExForm] = useState({ type: "lari", mins: 30, date: today() });
  const [mealDate, setMealDate] = useState(today());
  const [addingMeal, setAddingMeal] = useState(null);
  const [customFood, setCustomFood] = useState({ name: "", cal: 0, protein: 0, carb: 0, fat: 0, sugar: 0 });
  const [foodSearch, setFoodSearch] = useState("");

  const START = "2026-06-20";
  const END = "2026-09-20";
  const GOAL = 55;
  const START_W = 63;

  useEffect(() => { save("wt_weights", weights); }, [weights]);
  useEffect(() => { save("wt_exercises", exercises); }, [exercises]);
  useEffect(() => { save("wt_meals", meals); }, [meals]);

  const latestWeight = weights.length ? weights[weights.length - 1].value : START_W;
  const lost = (START_W - latestWeight).toFixed(1);
  const remaining = (latestWeight - GOAL).toFixed(1);
  const pct = Math.min(100, ((START_W - latestWeight) / (START_W - GOAL)) * 100).toFixed(0);
  const bmi = calcBMI(latestWeight);
  const bmiInfo = bmiLabel(parseFloat(bmi));
  const daysPct = progressDays(START, END);

  const todayExercises = exercises.filter((e) => e.date === today());
  const totalBurn = todayExercises.reduce((s, e) => s + calBurn(
    EXERCISE_TYPES.find((t) => t.id === e.type)?.met || 5, e.mins, latestWeight), 0);

  const todayMeals = meals[mealDate] || {};
  const allFoodsToday = Object.values(todayMeals).flat();
  const totalCal = allFoodsToday.reduce((s, f) => s + (f.cal || 0), 0);
  const totalProtein = allFoodsToday.reduce((s, f) => s + (f.protein || 0), 0);
  const totalCarb = allFoodsToday.reduce((s, f) => s + (f.carb || 0), 0);
  const totalFat = allFoodsToday.reduce((s, f) => s + (f.fat || 0), 0);
  const totalSugar = allFoodsToday.reduce((s, f) => s + (f.sugar || 0), 0);

  const TARGET_CAL = 1500;
  const netCal = totalCal - totalBurn;

  const addWeight = () => {
    const v = parseFloat(newWeight);
    if (!v || v < 30 || v > 200) return;
    const updated = [...weights.filter((w) => w.date !== weightDate), { date: weightDate, value: v }]
      .sort((a, b) => a.date.localeCompare(b.date));
    setWeights(updated);
    setNewWeight("");
  };

  const addExercise = () => {
    setExercises([...exercises, { ...exForm, id: Date.now() }]);
    setExForm({ ...exForm, type: "lari", mins: 30 });
  };

  const addFoodToMeal = (slotId, food) => {
    const key = mealDate;
    const current = meals[key] || {};
    const slot = current[slotId] || [];
    setMeals({ ...meals, [key]: { ...current, [slotId]: [...slot, { ...food, id: Date.now() }] } });
    setAddingMeal(null);
    setFoodSearch("");
  };

  const removeFoodFromMeal = (slotId, foodId) => {
    const key = mealDate;
    const current = meals[key] || {};
    const slot = (current[slotId] || []).filter((f) => f.id !== foodId);
    setMeals({ ...meals, [key]: { ...current, [slotId]: slot } });
  };

  const filteredFoods = FOOD_PRESETS.filter((f) =>
    f.name.toLowerCase().includes(foodSearch.toLowerCase()));

  const weightChartData = weights.slice(-14);
  const maxW = Math.max(...weightChartData.map((w) => w.value), START_W) + 1;
  const minW = Math.min(...weightChartData.map((w) => w.value), GOAL) - 1;
  const chartH = 160;
  const chartW = 340;
  const toY = (v) => chartH - ((v - minW) / (maxW - minW)) * chartH;

  // ── Render ──
  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Inter', system-ui, sans-serif", maxWidth: 480, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "16px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: -0.5 }}>Caca's 90-Day Challenge 💪</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: C.sub }}>{todayLabel()}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.teal }}>{latestWeight} kg</div>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4 }}>
          {[
            { id: "dashboard", icon: "📊", label: "Dashboard" },
            { id: "exercise", icon: "💪", label: "Olahraga" },
            { id: "meal", icon: "🍽️", label: "Makan" },
            { id: "log", icon: "📋", label: "Log" },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: "8px 4px", background: "none", border: "none", cursor: "pointer",
                color: tab === t.id ? C.teal : C.sub,
                borderBottom: tab === t.id ? `2px solid ${C.teal}` : "2px solid transparent",
                fontSize: 11, fontWeight: 600, transition: "all .15s",
              }}>
              {t.icon}<br />{t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 16px 80px" }}>

        {/* ── DASHBOARD ── */}
        {tab === "dashboard" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Main progress card */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Progres Target</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.sub }}>Awal</div>
                  <div style={{ fontSize: 24, fontWeight: 800 }}>{START_W} <span style={{ fontSize: 13, color: C.sub }}>kg</span></div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: C.sub }}>Berkurang</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: C.teal }}>-{lost} <span style={{ fontSize: 13 }}>kg</span></div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, color: C.sub }}>Target</div>
                  <div style={{ fontSize: 24, fontWeight: 800 }}>{GOAL} <span style={{ fontSize: 13, color: C.sub }}>kg</span></div>
                </div>
              </div>
              {/* Progress bar weight */}
              <div style={{ background: C.faint, borderRadius: 99, height: 12, overflow: "hidden", marginBottom: 6 }}>
                <div style={{
                  background: `linear-gradient(90deg, ${C.teal}, ${C.purple})`,
                  height: "100%", borderRadius: 99,
                  width: `${pct}%`, transition: "width 1s ease",
                }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.sub }}>
                <span>{pct}% tercapai</span>
                <span>Sisa {remaining} kg</span>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                { label: "BMI", value: bmi, sub: bmiInfo.label, color: bmiInfo.color },
                { label: "Hari Berjalan", value: `${Math.floor((new Date() - new Date(START)) / 86400000)}`, sub: "dari 90 hari", color: C.amber },
                { label: "Waktu Program", value: `${daysPct}%`, sub: "timeline", color: C.purple },
              ].map((s) => (
                <div key={s.label} style={{ background: C.card, borderRadius: 12, padding: "12px 10px", border: `1px solid ${C.border}`, textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: C.sub, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: C.sub }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Today summary */}
            <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Hari Ini</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { label: "Kalori Masuk", value: `${totalCal}`, unit: "kkal", color: C.amber, target: TARGET_CAL },
                  { label: "Kalori Terbakar", value: `${totalBurn}`, unit: "kkal", color: C.teal },
                  { label: "Net Kalori", value: `${netCal}`, unit: "kkal", color: netCal > TARGET_CAL ? C.coral : C.green },
                  { label: "Protein", value: `${totalProtein}`, unit: "g", color: C.purple },
                ].map((s) => (
                  <div key={s.label} style={{ background: C.faint, borderRadius: 10, padding: 12 }}>
                    <div style={{ fontSize: 10, color: C.sub }}>{s.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value} <span style={{ fontSize: 11 }}>{s.unit}</span></div>
                    {s.target && (
                      <div style={{ marginTop: 4, background: C.border, borderRadius: 99, height: 4 }}>
                        <div style={{ background: s.color, borderRadius: 99, height: 4, width: `${Math.min(100, (totalCal / s.target) * 100)}%` }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Weight chart */}
            {weightChartData.length > 1 && (
              <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 12 }}>Grafik Berat (14 hari)</div>
                <svg width="100%" viewBox={`0 0 ${chartW} ${chartH + 24}`} style={{ overflow: "visible" }}>
                  {/* Goal line */}
                  <line x1={0} y1={toY(GOAL)} x2={chartW} y2={toY(GOAL)} stroke={C.teal} strokeDasharray="4 3" strokeWidth={1} opacity={0.5} />
                  <text x={chartW - 4} y={toY(GOAL) - 4} fill={C.teal} fontSize={9} textAnchor="end">{GOAL}kg target</text>
                  {/* Line */}
                  {weightChartData.map((w, i) => {
                    if (i === 0) return null;
                    const prev = weightChartData[i - 1];
                    const x1 = ((i - 1) / (weightChartData.length - 1)) * chartW;
                    const x2 = (i / (weightChartData.length - 1)) * chartW;
                    return <line key={i} x1={x1} y1={toY(prev.value)} x2={x2} y2={toY(w.value)}
                      stroke={C.teal} strokeWidth={2.5} strokeLinecap="round" />;
                  })}
                  {/* Points */}
                  {weightChartData.map((w, i) => {
                    const x = (i / (weightChartData.length - 1)) * chartW;
                    const y = toY(w.value);
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r={4} fill={C.teal} />
                        {i === weightChartData.length - 1 && (
                          <text x={x} y={y - 8} fill={C.teal} fontSize={10} textAnchor="middle" fontWeight="700">{w.value}</text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {/* Log weight */}
            <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>📝 Catat Berat Badan</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                <input type="date" value={weightDate} onChange={(e) => setWeightDate(e.target.value)}
                  max={today()}
                  style={{ flex: 1, background: C.faint, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 13 }} />
                {weightDate !== today() && (
                  <span style={{ alignSelf: "center", fontSize: 11, color: C.amber }}>📅 Lampau</span>
                )}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input value={newWeight} onChange={(e) => setNewWeight(e.target.value)}
                  placeholder="e.g. 62.5"
                  style={{ flex: 1, background: C.faint, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 15 }} />
                <span style={{ alignSelf: "center", color: C.sub }}>kg</span>
                <button onClick={addWeight}
                  style={{ background: C.teal, color: "#000", border: "none", borderRadius: 10, padding: "10px 18px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
                  Simpan
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── EXERCISE ── */}
        {tab === "exercise" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 14 }}>➕ Tambah Olahraga</div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
                {EXERCISE_TYPES.map((e) => (
                  <button key={e.id} onClick={() => setExForm({ ...exForm, type: e.id })}
                    style={{
                      background: exForm.type === e.id ? C.tealDim : C.faint,
                      border: `1px solid ${exForm.type === e.id ? C.teal : C.border}`,
                      borderRadius: 10, padding: "8px 4px", cursor: "pointer", color: C.text, textAlign: "center",
                      fontSize: 11, transition: "all .15s",
                    }}>
                    <div style={{ fontSize: 18 }}>{e.icon}</div>
                    <div style={{ fontSize: 9, marginTop: 2, color: exForm.type === e.id ? C.teal : C.sub, fontWeight: 600, lineHeight: 1.3 }}>{e.label}</div>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: C.sub, marginBottom: 4 }}>Durasi (menit)</div>
                  <input type="number" value={exForm.mins}
                    onChange={(e) => setExForm({ ...exForm, mins: parseInt(e.target.value) || 30 })}
                    style={{ width: "100%", background: C.faint, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 15, boxSizing: "border-box" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: C.sub, marginBottom: 4 }}>Tanggal</div>
                  <input type="date" value={exForm.date}
                    onChange={(e) => setExForm({ ...exForm, date: e.target.value })}
                    style={{ width: "100%", background: C.faint, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 13, boxSizing: "border-box" }} />
                </div>
              </div>

              {/* Preview burn */}
              {(() => {
                const ex = EXERCISE_TYPES.find((t) => t.id === exForm.type);
                const burn = calBurn(ex?.met || 5, exForm.mins, latestWeight);
                return (
                  <div style={{ background: C.tealDim, border: `1px solid ${C.teal}22`, borderRadius: 10, padding: "10px 14px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: C.sub }}>{ex?.icon} {ex?.label} · {exForm.mins} menit</span>
                    <span style={{ fontWeight: 700, color: C.teal }}>~{burn} kkal</span>
                  </div>
                );
              })()}

              <button onClick={addExercise}
                style={{ width: "100%", background: C.teal, color: "#000", border: "none", borderRadius: 12, padding: "13px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
                💪 Catat Olahraga
              </button>
            </div>

            {/* Today's exercises */}
            {todayExercises.length > 0 && (
              <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>⚡ Olahraga Hari Ini</div>
                {todayExercises.map((e) => {
                  const type = EXERCISE_TYPES.find((t) => t.id === e.type);
                  const burn = calBurn(type?.met || 5, e.mins, latestWeight);
                  return (
                    <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 22 }}>{type?.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{type?.label}</div>
                          <div style={{ fontSize: 11, color: C.sub }}>{e.mins} menit</div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 700, color: C.teal }}>{burn} kkal</div>
                        <button onClick={() => setExercises(exercises.filter((x) => x.id !== e.id))}
                          style={{ background: "none", border: "none", color: C.sub, cursor: "pointer", fontSize: 11 }}>hapus</button>
                      </div>
                    </div>
                  );
                })}
                <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.sub, fontSize: 12 }}>Total terbakar hari ini</span>
                  <span style={{ fontWeight: 800, color: C.teal, fontSize: 16 }}>{totalBurn} kkal 🔥</span>
                </div>
              </div>
            )}

            {/* All exercise history */}
            {exercises.filter((e) => e.date !== today()).length > 0 && (
              <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>📅 Riwayat Olahraga</div>
                {[...exercises].reverse().filter((e) => e.date !== today()).slice(0, 10).map((e) => {
                  const type = EXERCISE_TYPES.find((t) => t.id === e.type);
                  const burn = calBurn(type?.met || 5, e.mins, latestWeight);
                  return (
                    <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span>{type?.icon}</span>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600 }}>{type?.label}</div>
                          <div style={{ fontSize: 10, color: C.sub }}>{e.date} · {e.mins} mnt</div>
                        </div>
                      </div>
                      <span style={{ color: C.amber, fontWeight: 600, fontSize: 12 }}>{burn} kkal</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── MEAL ── */}
        {tab === "meal" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Date selector */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="date" value={mealDate} onChange={(e) => setMealDate(e.target.value)}
                style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 13 }} />
            </div>

            {/* Macro summary */}
            {allFoodsToday.length > 0 && (
              <div style={{ background: C.card, borderRadius: 16, padding: 14, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>Ringkasan Nutrisi</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6, marginBottom: 10 }}>
                  {[
                    { label: "Protein", val: totalProtein, unit: "g", color: C.teal },
                    { label: "Karbo", val: totalCarb, unit: "g", color: C.amber },
                    { label: "Lemak", val: totalFat, unit: "g", color: C.purple },
                    { label: "Gula", val: totalSugar, unit: "g", color: C.coral },
                  ].map((m) => (
                    <div key={m.label} style={{ textAlign: "center", background: C.faint, borderRadius: 10, padding: "8px 4px" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: m.color }}>{m.val}</div>
                      <div style={{ fontSize: 9, color: C.sub }}>{m.unit} {m.label}</div>
                    </div>
                  ))}
                </div>
                {/* Macro bar */}
                {(() => {
                  const total = totalProtein + totalCarb + totalFat + totalSugar + 0.01;
                  return (
                    <div style={{ display: "flex", borderRadius: 99, overflow: "hidden", height: 8 }}>
                      <div style={{ background: C.teal, width: `${(totalProtein / total) * 100}%` }} />
                      <div style={{ background: C.amber, width: `${(totalCarb / total) * 100}%` }} />
                      <div style={{ background: C.purple, width: `${(totalFat / total) * 100}%` }} />
                      <div style={{ background: C.coral, width: `${(totalSugar / total) * 100}%` }} />
                    </div>
                  );
                })()}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <span style={{ fontSize: 11, color: C.sub }}>Total: <b style={{ color: C.amber }}>{totalCal} kkal</b></span>
                  <span style={{ fontSize: 11, color: totalCal > TARGET_CAL ? C.coral : C.green }}>
                    {totalCal > TARGET_CAL ? `⚠️ +${totalCal - TARGET_CAL} melebihi target` : `✅ Sisa ${TARGET_CAL - totalCal} kkal`}
                  </span>
                </div>
              </div>
            )}

            {/* Meal slots */}
            {MEAL_SLOTS.map((slot) => {
              const slotFoods = (todayMeals[slot.id] || []);
              const slotCal = slotFoods.reduce((s, f) => s + (f.cal || 0), 0);
              return (
                <div key={slot.id} style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                  {/* Slot header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: C.faint }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 18 }}>{slot.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13 }}>{slot.label}</div>
                        <div style={{ fontSize: 11, color: C.sub }}>⏰ {slot.time}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {slotCal > 0 && <span style={{ fontSize: 12, fontWeight: 600, color: C.amber }}>{slotCal} kkal</span>}
                      <button onClick={() => setAddingMeal(slot.id)}
                        style={{ background: C.tealDim, border: `1px solid ${C.teal}44`, color: C.teal, borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                        + Tambah
                      </button>
                    </div>
                  </div>

                  {/* Foods */}
                  {slotFoods.map((f) => {
                    const mt = macroType(f);
                    return (
                      <div key={f.id} style={{ padding: "10px 16px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{f.name}</div>
                          <div style={{ display: "flex", gap: 6, marginTop: 3, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 9, background: mt.color + "22", color: mt.color, borderRadius: 6, padding: "2px 7px", fontWeight: 700 }}>{mt.label}</span>
                            {f.protein > 0 && <span style={{ fontSize: 9, color: C.teal }}>P:{f.protein}g</span>}
                            {f.carb > 0 && <span style={{ fontSize: 9, color: C.amber }}>K:{f.carb}g</span>}
                            {f.sugar > 0 && <span style={{ fontSize: 9, color: C.coral }}>G:{f.sugar}g</span>}
                          </div>
                        </div>
                        <div style={{ textAlign: "right", marginLeft: 8 }}>
                          <div style={{ fontWeight: 700, color: C.amber }}>{f.cal} kkal</div>
                          <button onClick={() => removeFoodFromMeal(slot.id, f.id)}
                            style={{ background: "none", border: "none", color: C.sub, cursor: "pointer", fontSize: 10 }}>×</button>
                        </div>
                      </div>
                    );
                  })}

                  {slotFoods.length === 0 && (
                    <div style={{ padding: "10px 16px", fontSize: 12, color: C.sub, fontStyle: "italic" }}>Belum ada makanan dicatat</div>
                  )}
                </div>
              );
            })}

            {/* Modal add food */}
            {addingMeal && (
              <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 100, display: "flex", alignItems: "flex-end" }}
                onClick={(e) => { if (e.target === e.currentTarget) setAddingMeal(null); }}>
                <div style={{ background: C.surface, borderRadius: "20px 20px 0 0", padding: 20, width: "100%", maxHeight: "80vh", overflowY: "auto", boxSizing: "border-box", maxWidth: 480, margin: "0 auto" }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>
                    {MEAL_SLOTS.find((s) => s.id === addingMeal)?.icon} Tambah ke {MEAL_SLOTS.find((s) => s.id === addingMeal)?.label}
                  </div>

                  <input placeholder="🔍 Cari makanan..." value={foodSearch}
                    onChange={(e) => setFoodSearch(e.target.value)}
                    style={{ width: "100%", background: C.faint, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 14, marginBottom: 12, boxSizing: "border-box" }} />

                  {/* Custom food */}
                  <div style={{ background: C.card, borderRadius: 12, padding: 12, marginBottom: 12, border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 11, color: C.sub, marginBottom: 8, fontWeight: 700 }}>TAMBAH MANUAL</div>
                    <input placeholder="Nama makanan" value={customFood.name}
                      onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                      style={{ width: "100%", background: C.faint, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 12px", color: C.text, fontSize: 13, marginBottom: 8, boxSizing: "border-box" }} />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", gap: 6, marginBottom: 8 }}>
                      {["cal", "protein", "carb", "fat", "sugar"].map((f) => (
                        <div key={f}>
                          <div style={{ fontSize: 9, color: C.sub, textTransform: "capitalize", marginBottom: 2 }}>{f === "cal" ? "kkal" : f}</div>
                          <input type="number" value={customFood[f] || ""}
                            onChange={(e) => setCustomFood({ ...customFood, [f]: parseFloat(e.target.value) || 0 })}
                            style={{ width: "100%", background: C.faint, border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 8px", color: C.text, fontSize: 12, boxSizing: "border-box" }} />
                        </div>
                      ))}
                    </div>
                    <button onClick={() => { if (customFood.name) { addFoodToMeal(addingMeal, customFood); setCustomFood({ name: "", cal: 0, protein: 0, carb: 0, fat: 0, sugar: 0 }); } }}
                      style={{ width: "100%", background: C.amberDim, border: `1px solid ${C.amber}44`, color: C.amber, borderRadius: 8, padding: "8px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
                      + Tambah Manual
                    </button>
                  </div>

                  {/* Presets */}
                  {filteredFoods.map((f) => {
                    const mt = macroType(f);
                    return (
                      <button key={f.name} onClick={() => addFoodToMeal(addingMeal, f)}
                        style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", marginBottom: 6, cursor: "pointer", textAlign: "left", color: C.text }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{f.name}</div>
                            <div style={{ display: "flex", gap: 6, marginTop: 3 }}>
                              <span style={{ fontSize: 9, background: mt.color + "22", color: mt.color, borderRadius: 6, padding: "2px 7px", fontWeight: 700 }}>{mt.label}</span>
                              <span style={{ fontSize: 10, color: C.sub }}>P:{f.protein}g · K:{f.carb}g · G:{f.sugar}g</span>
                            </div>
                          </div>
                          <span style={{ fontWeight: 700, color: C.amber, fontSize: 14 }}>{f.cal}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── LOG ── */}
        {tab === "log" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Weight history */}
            <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>⚖️ Riwayat Berat Badan</div>
              {[...weights].reverse().map((w, i) => {
                const prev = weights[weights.length - 2 - i];
                const diff = prev ? (w.value - prev.value).toFixed(1) : null;
                return (
                  <div key={w.date} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{new Date(w.date).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" })}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {diff !== null && (
                        <span style={{ fontSize: 11, color: parseFloat(diff) < 0 ? C.teal : C.coral, fontWeight: 600 }}>
                          {parseFloat(diff) < 0 ? "▼" : "▲"} {Math.abs(diff)} kg
                        </span>
                      )}
                      <span style={{ fontWeight: 800, fontSize: 16 }}>{w.value} kg</span>
                    </div>
                  </div>
                );
              })}
              {weights.length === 0 && <div style={{ color: C.sub, fontSize: 12 }}>Belum ada data berat.</div>}
            </div>

            {/* Tips */}
            <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.teal}44` }}>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: C.teal }}>💡 Tips Program Kurus Sehat</div>
              {[
                { icon: "🥗", tip: "Defisit kalori 300-500 kkal/hari untuk turun 0.3-0.5kg/minggu" },
                { icon: "💪", tip: "Kombinasi cardio + strength training untuk mempertahankan massa otot" },
                { icon: "💧", tip: "Minum 2-3 liter air putih per hari, terutama sebelum makan" },
                { icon: "😴", tip: "Tidur 7-9 jam untuk regulasi hormon ghrelin & leptin" },
                { icon: "🕐", tip: "Jaga jarak makan 3-4 jam untuk kontrol insulin" },
                { icon: "🥩", tip: "Target protein 1.6-2g per kg berat badan untuk jaga otot" },
              ].map((t) => (
                <div key={t.tip} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 16 }}>{t.icon}</span>
                  <span style={{ fontSize: 12, color: C.sub, lineHeight: 1.5 }}>{t.tip}</span>
                </div>
              ))}
            </div>

            {/* Weekly exercise summary */}
            {exercises.length > 0 && (
              <div style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>📊 Statistik Olahraga</div>
                {(() => {
                  const totalMins = exercises.reduce((s, e) => s + e.mins, 0);
                  const totalKcal = exercises.reduce((s, e) => {
                    const t = EXERCISE_TYPES.find((t) => t.id === e.type);
                    return s + calBurn(t?.met || 5, e.mins, latestWeight);
                  }, 0);
                  const freq = {};
                  exercises.forEach((e) => { freq[e.type] = (freq[e.type] || 0) + 1; });
                  const fav = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
                  const favType = EXERCISE_TYPES.find((t) => t.id === fav?.[0]);
                  return (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                      {[
                        { label: "Total Sesi", value: exercises.length, unit: "sesi", color: C.purple },
                        { label: "Total Waktu", value: totalMins, unit: "menit", color: C.teal },
                        { label: "Total Bakar", value: totalKcal, unit: "kkal", color: C.amber },
                      ].map((s) => (
                        <div key={s.label} style={{ background: C.faint, borderRadius: 10, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 9, color: C.sub, marginBottom: 3 }}>{s.label}</div>
                          <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</div>
                          <div style={{ fontSize: 9, color: C.sub }}>{s.unit}</div>
                        </div>
                      ))}
                      {favType && (
                        <div style={{ gridColumn: "1 / -1", background: C.faint, borderRadius: 10, padding: 10, display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 24 }}>{favType.icon}</span>
                          <div>
                            <div style={{ fontSize: 10, color: C.sub }}>Olahraga Favorit</div>
                            <div style={{ fontWeight: 700, color: C.teal }}>{favType.label}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom safe area */}
      <div style={{ height: 20 }} />
    </div>
  );
}
