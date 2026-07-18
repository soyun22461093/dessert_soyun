import { useEffect, useState } from "react";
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

export default function Home() {
  const [likedIds, setLikedIds] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [heroRecipe, setHeroRecipe] = useState(null);

  useEffect(() => {
  const stored = JSON.parse(localStorage.getItem("likedRecipes") || "[]");
  setLikedIds(stored);

  // 히어로 랜덤 레시피
  const random = recipes[Math.floor(Math.random() * recipes.length)];
  setHeroRecipe(random);

  // 찜 목록 기반 추천 (localStorage 읽은 직후 바로 계산)
  const liked = recipes.filter((r) => stored.includes(r.id));
  if (liked.length > 0) {
    setRecommended(liked.slice(0, 3));
  } else {
    const shuffled = [...recipes].sort(() => Math.random() - 0.5);
    setRecommended(shuffled.slice(0, 3));
  }
}, []);

// 홈 화면에서 찜 토글 시 실시간 반영
useEffect(() => {
  if (likedIds.length === 0) return; // 초기 빈 배열엔 반응 안 함
  const liked = recipes.filter((r) => likedIds.includes(r.id));
  if (liked.length > 0) {
    setRecommended(liked.slice(0, 3));
  } else {
    const shuffled = [...recipes].sort(() => Math.random() - 0.5);
    setRecommended(shuffled.slice(0, 3));
  }
}, [likedIds]);
  
const toggleLike = (id) => {
    const updated = likedIds.includes(id)
      ? likedIds.filter((i) => i !== id)
      : [...likedIds, id];
    setLikedIds(updated);
    localStorage.setItem("likedRecipes", JSON.stringify(updated));
  };

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", fontFamily: "sans-serif" }}>

      {/* ── 히어로 섹션 ── */}
      <section style={{
        display: "flex",
        alignItems: "center",
        minHeight: "calc(100vh - 60px)",
        padding: "0 8vw",
        gap: "6vw",
        backgroundColor: C.bg,
      }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <span style={{
            display: "inline-block",
            backgroundColor: C.primaryLight,
            color: C.primary,
            fontSize: "13px",
            borderRadius: "999px",
            padding: "7px 18px",
            marginBottom: "32px",
            width: "fit-content",
            fontWeight: "600",
          }}>
            🍰 오늘의 디저트 레시피
          </span>

          <h1 style={{
            fontSize: "clamp(48px, 6vw, 80px)",
            fontWeight: "900",
            lineHeight: 1.05,
            color: C.text,
            marginBottom: "28px",
            letterSpacing: "-2px",
          }}>
            Making<br />
            Your<br />
            <span style={{ color: C.primary }}>Favorite</span>
          </h1>

          <p style={{
            fontSize: "clamp(14px, 1.4vw, 17px)",
            color: C.textSub,
            lineHeight: 1.85,
            marginBottom: "48px",
            maxWidth: "420px",
          }}>
            초보도 따라할 수 있는 디저트 레시피를<br />
            단계별로 안내해드려요.<br />
            오늘은 어떤 달콤함을 만들어볼까요?
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/recipe" style={{
              backgroundColor: C.primary,
              color: C.white,
              padding: "16px 34px",
              borderRadius: "999px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: "700",
            }}>
              레시피 둘러보기 →
            </Link>
            <Link to="/guide" style={{
              backgroundColor: "transparent",
              color: C.text,
              padding: "16px 34px",
              borderRadius: "999px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: "600",
              border: `1.5px solid ${C.border}`,
            }}>
              초보 베이킹 가이드
            </Link>
          </div>
        </div>

        <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center" }}>
          <img
            src={heroRecipe ? heroRecipe.image : "https://placehold.co/700x560?text=로딩중"}
            alt="오늘의 레시피"
            style={{
              width: "100%",
              height: "500px",
              objectFit: "cover",
              borderRadius: "28px",
            }}
          />
          <div style={{
            position: "absolute",
            bottom: "28px",
            left: "0px",
            backgroundColor: C.white,
            borderRadius: "18px",
            padding: "16px 26px",
            boxShadow: "0 8px 32px rgba(45,30,71,0.12)",
          }}>
            <p style={{ fontSize: "11px", color: C.primary, fontWeight: "700", marginBottom: "5px", letterSpacing: "1.5px" }}>
              FEATURED
            </p>
            <p style={{ fontSize: "16px", fontWeight: "800", color: C.text }}>
              {heroRecipe ? heroRecipe.title : "오늘의 추천 레시피"}
            </p>
          </div>
        </div>
      </section>

      {/* ── 구분선 ── */}
      <div style={{ height: "1px", backgroundColor: C.border }} />

      {/* ── 추천 카드 섹션 ── */}
      <section style={{ backgroundColor: C.bg, padding: "80px 8vw 60px" }}>
        <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "10px" }}>
          TODAY'S PICK
        </p>
        <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "800", color: C.text, marginBottom: "8px" }}>
          오늘의 추천 레시피
        </h2>
        <p style={{ fontSize: "15px", color: C.textMuted, marginBottom: "48px" }}>
          오늘의 랜덤 추천 레시피예요 🎲
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px" }}>
          {recommended.map((recipe) => (
            <div key={recipe.id} style={{
              backgroundColor: C.white,
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow: "0 2px 20px rgba(45,30,71,0.07)",
            }}>
              <div style={{ position: "relative" }}>
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  style={{ width: "100%", height: "220px", objectFit: "cover" }}
                />
                <button
                  onClick={() => toggleLike(recipe.id)}
                  style={{
                    position: "absolute", top: "14px", right: "14px",
                    backgroundColor: C.white, border: "none", borderRadius: "999px",
                    width: "36px", height: "36px", cursor: "pointer", fontSize: "17px",
                    color: likedIds.includes(recipe.id) ? C.primary : "#ccc",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  ♥
                </button>
              </div>
              <div style={{ padding: "22px" }}>
                <span style={{
                  fontSize: "11px", color: C.primary, fontWeight: "700",
                  backgroundColor: C.primaryLight, padding: "4px 12px", borderRadius: "999px",
                }}>
                  {recipe.category}
                </span>
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: C.text, margin: "12px 0 6px" }}>
                  {recipe.title}
                </h3>
                <p style={{ fontSize: "13px", color: C.textMuted, marginBottom: "18px", lineHeight: 1.65 }}>
                  {recipe.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: C.textMuted }}>⏱ {recipe.time}분</span>
                  <Link to={`/recipe/${recipe.id}`} style={{
                    fontSize: "13px", color: C.primaryDark,
                    textDecoration: "none", fontWeight: "700",
                  }}>
                    레시피 보기 →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link to="/recipe" style={{
            fontSize: "14px", color: C.primary, fontWeight: "700",
            textDecoration: "none", border: `1.5px solid ${C.primary}`,
            padding: "12px 32px", borderRadius: "999px",
          }}>
            전체 레시피 보기 →
          </Link>
        </div>
      </section>

      {/* ── 베이킹 가이드 배너 ── */}
      <section style={{ backgroundColor: C.bg, padding: "0 8vw 100px" }}>
        <div style={{
          backgroundColor: C.primaryDark,
          borderRadius: "24px",
          padding: "52px 60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "40px",
        }}>
          <div>
            <p style={{ fontSize: "13px", color: "#a78bfa", fontWeight: "700", letterSpacing: "2px", marginBottom: "12px" }}>
              BAKING GUIDE
            </p>
            <h2 style={{
              fontSize: "clamp(20px, 2.5vw, 30px)", fontWeight: "900",
              color: C.white, marginBottom: "10px", lineHeight: 1.3,
            }}>
              초보 베이커이신가요? 🍞<br />
              어려우신가요?
            </h2>
            <p style={{ fontSize: "15px", color: "#c4b8d4", lineHeight: 1.7 }}>
              크림화, 머랭, 반죽 휴지까지<br />
              베이킹 가이드에서 쉽게 확인하세요.
            </p>
          </div>
          <Link to="/guide" style={{
            backgroundColor: C.primary,
            color: C.white,
            padding: "16px 36px",
            borderRadius: "999px",
            textDecoration: "none",
            fontSize: "15px",
            fontWeight: "700",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}>
            베이킹 가이드 보기 →
          </Link>
        </div>
      </section>

    </div>
  );
}