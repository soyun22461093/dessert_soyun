import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/data";

const C = {
  bg: "#FFF9E6",
  primary: "#7D74A9",
  primaryDark: "#2D1E47",
  primaryLight: "#eeebf5",
  white: "#ffffff",
  text: "#2D1E47",
  textSub: "#6b6267",
  textMuted: "#a09a96",
  border: "#e8e2d9",
};

const DIFFICULTY_COLOR = {
  초급: { bg: "#e8f5e9", text: "#2e7d32" },
  중급: { bg: "#fff3e0", text: "#e65100" },
  상급: { bg: "#fce4ec", text: "#c62828" },
};

const CATEGORIES = ["전체", "쿠키", "케이크", "머핀", "컵케이크", "머랭", "구움과자"];
const DIFFICULTIES = ["전체", "초급", "중급", "상급"];
const FLAVORS = ["전체", "초코", "딸기", "녹차", "바닐라", "레몬", "카라멜"];

export default function Recipe() {
  const [likedIds, setLikedIds] = useState([]);
  const [category, setCategory] = useState("전체");
  const [difficulty, setDifficulty] = useState("전체");
  const [flavor, setFlavor] = useState("전체");

  useEffect(() => {
    setLikedIds(JSON.parse(localStorage.getItem("likedRecipes") || "[]"));
  }, []);

  const toggleLike = (id) => {
    const updated = likedIds.includes(id)
      ? likedIds.filter((i) => i !== id)
      : [...likedIds, id];
    setLikedIds(updated);
    localStorage.setItem("likedRecipes", JSON.stringify(updated));
  };

  const filtered = recipes.filter((r) => {
    const catOk = category === "전체" || r.category === category;
    const diffOk = difficulty === "전체" || r.difficulty === difficulty;
    const flavorOk = flavor === "전체" || r.flavor.includes(flavor);
    return catOk && diffOk && flavorOk;
  });

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      {/* 헤더 */}
      <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "10px" }}>
        RECIPE
      </p>
      <h1 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: "900", color: C.text, marginBottom: "8px", letterSpacing: "-1px" }}>
        레시피
      </h1>
      <p style={{ fontSize: "15px", color: C.textSub, marginBottom: "40px" }}>
        원하는 디저트를 찾아보세요 🍰
      </p>

      {/* 필터 */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "40px" }}>
        <FilterRow label="카테고리" options={CATEGORIES} value={category} onChange={setCategory} />
        <FilterRow label="난이도" options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} />
        <FilterRow label="맛" options={FLAVORS} value={flavor} onChange={setFlavor} />
      </div>

      {/* 결과 수 */}
      <p style={{ fontSize: "14px", color: C.textMuted, marginBottom: "24px" }}>
        {filtered.length}개의 레시피
      </p>

      {/* 카드 그리드 */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px", color: C.textMuted }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
          <p style={{ fontSize: "18px", fontWeight: "700", color: C.text }}>해당하는 레시피가 없어요</p>
          <p style={{ fontSize: "14px", marginTop: "8px" }}>필터를 바꿔보세요</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          {filtered.map((recipe) => (
            <div key={recipe.id} style={{
              backgroundColor: C.white,
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
            }}>
              {/* 이미지 */}
              <div style={{ position: "relative" }}>
                <img src={recipe.image} alt={recipe.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                {/* 찜 버튼 */}
                <button
                  onClick={() => toggleLike(recipe.id)}
                  style={{
                    position: "absolute", top: "12px", right: "12px",
                    backgroundColor: C.white, border: "none", borderRadius: "999px",
                    width: "36px", height: "36px", cursor: "pointer", fontSize: "17px",
                    color: likedIds.includes(recipe.id) ? C.primary : "#ccc",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  ♥
                </button>
                {/* 난이도 뱃지 */}
                <span style={{
                  position: "absolute", top: "12px", left: "12px",
                  fontSize: "11px", fontWeight: "700",
                  backgroundColor: DIFFICULTY_COLOR[recipe.difficulty].bg,
                  color: DIFFICULTY_COLOR[recipe.difficulty].text,
                  padding: "4px 10px", borderRadius: "999px",
                }}>
                  {recipe.difficulty}
                </span>
              </div>

              {/* 내용 */}
              <div style={{ padding: "20px" }}>
                {/* 카테고리 */}
                <span style={{
                  fontSize: "11px", color: C.primary, fontWeight: "700",
                  backgroundColor: C.primaryLight, padding: "3px 10px", borderRadius: "999px",
                }}>
                  {recipe.category}
                </span>

                {/* 제목 */}
                <h3 style={{ fontSize: "17px", fontWeight: "700", color: C.text, margin: "10px 0 6px" }}>
                  {recipe.title}
                </h3>

                {/* 설명 */}
                <p style={{ fontSize: "12px", color: C.textMuted, marginBottom: "12px", lineHeight: 1.6 }}>
                  {recipe.description}
                </p>

                {/* 맛 태그 */}
                {recipe.flavor.length > 0 && (
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
                    {recipe.flavor.map((f) => (
                      <span key={f} style={{
                        fontSize: "11px", color: C.textSub,
                        backgroundColor: "#f3f0f8",
                        padding: "3px 10px", borderRadius: "999px",
                      }}>
                        # {f}
                      </span>
                    ))}
                  </div>
                )}

                {/* 하단 정보 */}
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: `1px solid ${C.border}`, paddingTop: "12px",
                }}>
                  <div style={{ display: "flex", gap: "14px" }}>
                    <span style={{ fontSize: "12px", color: C.textMuted }}>⏱ {recipe.time}분</span>
                    <span style={{ fontSize: "12px", color: C.textMuted }}>👤 {recipe.servings}인분</span>
                  </div>
                  <Link to={`/recipe/${recipe.id}`} style={{
                    fontSize: "13px", color: C.primaryDark,
                    textDecoration: "none", fontWeight: "700",
                  }}>
                    보기 →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterRow({ label, options, value, onChange }) {
  const C = {
    primary: "#7D74A9",
    white: "#ffffff",
    textSub: "#6b6267",
    border: "#e8e2d9",
    text: "#2D1E47",
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <span style={{ fontSize: "13px", fontWeight: "700", color: C.text, minWidth: "52px" }}>
        {label}
      </span>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: "600",
              border: value === opt ? "none" : `1.5px solid ${C.border}`,
              backgroundColor: value === opt ? C.primary : C.white,
              color: value === opt ? C.white : C.textSub,
              cursor: "pointer",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}