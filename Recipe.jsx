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

const CATEGORIES = ["전체", "쿠키", "케이크", "빵", "마카롱"];
const DIFFICULTIES = ["전체", "초급", "중급", "상급"];
const FLAVORS = ["전체", "초코", "딸기", "녹차", "바닐라", "치즈", "커피", "시나몬", "홍차"];

export default function Recipe() {
  const [likedIds, setLikedIds] = useState([]);
  const [category, setCategory] = useState("전체");
  const [difficulty, setDifficulty] = useState("전체");
  const [flavor, setFlavor] = useState("전체");
  const [search, setSearch] = useState("");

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
    const searchOk = search === "" || r.title.includes(search);
    return catOk && diffOk && flavorOk && searchOk;
  });

  const resetFilters = () => {
    setCategory("전체");
    setDifficulty("전체");
    setFlavor("전체");
    setSearch("");
  };

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh" }}>

      {/* 헤더 */}
      <div style={{ padding: "48px 8vw 32px" }}>
        <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "8px" }}>
          RECIPE
        </p>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "900", color: C.text, marginBottom: "8px", letterSpacing: "-1px" }}>
          레시피
        </h1>
        <p style={{ fontSize: "15px", color: C.textSub }}>
          원하는 디저트를 찾아보세요 🍰 총 {recipes.length}가지 레시피
        </p>
      </div>

      <div style={{ display: "flex", gap: "28px", padding: "0 8vw 80px", alignItems: "flex-start" }}>

        {/* ── 왼쪽 사이드바 필터 ── */}
        <div style={{
          width: "220px",
          flexShrink: 0,
          position: "sticky",
          top: "80px",
          alignSelf: "flex-start",
        }}>
          <div style={{
            backgroundColor: C.white,
            borderRadius: "20px",
            padding: "24px",
            boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
          }}>

            {/* 검색 */}
            <div style={{ marginBottom: "24px" }}>
              <p style={{ fontSize: "12px", fontWeight: "700", color: C.text, marginBottom: "10px", letterSpacing: "1px" }}>
                🔍 검색
              </p>
              <input
                type="text"
                placeholder="레시피 이름"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "10px",
                  border: `1.5px solid ${C.border}`,
                  fontSize: "13px",
                  color: C.text,
                  backgroundColor: C.bg,
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />
            </div>

            {/* 카테고리 */}
            <SidebarSection title="카테고리" options={CATEGORIES} value={category} onChange={setCategory} />

            {/* 난이도 */}
            <SidebarSection title="난이도" options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} diffColor={DIFFICULTY_COLOR} />

            {/* 맛 */}
            <SidebarSection title="맛" options={FLAVORS} value={flavor} onChange={setFlavor} />

            {/* 초기화 */}
            <button
              onClick={resetFilters}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "10px",
                border: `1.5px solid ${C.border}`,
                backgroundColor: "transparent",
                color: C.textMuted,
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "8px",
              }}
            >
              필터 초기화
            </button>
          </div>
        </div>

        {/* ── 오른쪽 카드 그리드 ── */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* 결과 수 */}
          <p style={{ fontSize: "14px", color: C.textMuted, marginBottom: "20px" }}>
            총 <strong style={{ color: C.primaryDark }}>{filtered.length}개</strong>의 레시피
          </p>

          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "80px",
              backgroundColor: C.white, borderRadius: "20px",
              boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
            }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <p style={{ fontSize: "18px", fontWeight: "700", color: C.text }}>해당하는 레시피가 없어요</p>
              <p style={{ fontSize: "14px", color: C.textMuted, marginTop: "8px" }}>필터를 바꿔보세요</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
              {filtered.map((recipe) => (
                <div key={recipe.id} style={{
                  backgroundColor: C.white,
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
                }}>
                  {/* 이미지 */}
                  <div style={{ position: "relative" }}>
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      style={{ width: "100%", height: "180px", objectFit: "cover" }}
                    />
                    {/* 찜 버튼 */}
                    <button
                      onClick={() => toggleLike(recipe.id)}
                      style={{
                        position: "absolute", top: "10px", right: "10px",
                        backgroundColor: C.white, border: "none", borderRadius: "999px",
                        width: "32px", height: "32px", cursor: "pointer", fontSize: "15px",
                        color: likedIds.includes(recipe.id) ? C.primary : "#ccc",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      ♥
                    </button>
                    {/* 난이도 뱃지 */}
                    <span style={{
                      position: "absolute", top: "10px", left: "10px",
                      fontSize: "10px", fontWeight: "700",
                      backgroundColor: DIFFICULTY_COLOR[recipe.difficulty].bg,
                      color: DIFFICULTY_COLOR[recipe.difficulty].text,
                      padding: "3px 8px", borderRadius: "999px",
                    }}>
                      {recipe.difficulty}
                    </span>
                  </div>

                  {/* 내용 */}
                  <div style={{ padding: "16px" }}>
                    <span style={{
                      fontSize: "10px", color: C.primary, fontWeight: "700",
                      backgroundColor: C.primaryLight, padding: "3px 8px", borderRadius: "999px",
                    }}>
                      {recipe.category}
                    </span>

                    <h3 style={{ fontSize: "15px", fontWeight: "700", color: C.text, margin: "8px 0 4px" }}>
                      {recipe.title}
                    </h3>

                    <p style={{ fontSize: "11px", color: C.textMuted, marginBottom: "10px", lineHeight: 1.5 }}>
                      {recipe.description}
                    </p>

                    {/* 맛 태그 */}
                    {recipe.flavor.length > 0 && (
                      <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "10px" }}>
                        {recipe.flavor.map((f) => (
                          <span key={f} style={{
                            fontSize: "10px", color: C.textSub,
                            backgroundColor: "#f3f0f8",
                            padding: "2px 8px", borderRadius: "999px",
                          }}>
                            #{f}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* 하단 정보 */}
                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      borderTop: `1px solid ${C.border}`, paddingTop: "10px",
                    }}>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <span style={{ fontSize: "11px", color: C.textMuted }}>⏱ {recipe.time}분</span>
                        <span style={{ fontSize: "11px", color: C.textMuted }}>👤 {recipe.servings}인분</span>
                      </div>
                      <Link to={`/recipe/${recipe.id}`} style={{
                        fontSize: "12px", color: C.primaryDark,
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
      </div>
    </div>
  );
}

function SidebarSection({ title, options, value, onChange, diffColor }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ fontSize: "12px", fontWeight: "700", color: C.text, marginBottom: "10px", letterSpacing: "1px" }}>
        {title}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            style={{
              padding: "7px 12px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: value === opt ? C.primaryLight : "transparent",
              color: value === opt ? C.primary : C.textSub,
              fontWeight: value === opt ? "700" : "500",
              fontSize: "13px",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {diffColor && opt !== "전체" && (
              <span style={{
                width: "8px", height: "8px", borderRadius: "999px",
                backgroundColor: diffColor[opt]?.text || C.textMuted,
                flexShrink: 0,
              }} />
            )}
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
