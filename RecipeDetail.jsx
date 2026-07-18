import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { recipes, guideTerms } from "../data/data";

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

const TERM_MAP = {
  "크림화": 7,
  "폴딩": 8,
  "체 치다": 9,
  "글루텐": 10,
  "유화": 11,
  "실온 버터": 15,
  "차가운 버터": 15,
  "휴지": 2,
  "머랭": 14,
};

function HighlightedText({ text }) {
  const terms = Object.keys(TERM_MAP);
  let parts = [{ type: "text", content: text }];

  terms.forEach((term) => {
    parts = parts.flatMap((part) => {
      if (part.type !== "text") return [part];
      const segments = part.content.split(term);
      if (segments.length === 1) return [part];
      return segments.flatMap((seg, i) => {
        const result = [];
        if (seg) result.push({ type: "text", content: seg });
        if (i < segments.length - 1)
          result.push({ type: "term", content: term, id: TERM_MAP[term] });
        return result;
      });
    });
  });

  return (
    <span>
      {parts.map((part, i) =>
        part.type === "term" ? (
          <Link
            key={i}
            to={`/guide/${part.id}`}
            style={{
              color: C.primary,
              fontWeight: "700",
              textDecoration: "underline",
              textDecorationStyle: "dotted",
            }}
          >
            {part.content}
          </Link>
        ) : (
          <span key={i}>{part.content}</span>
        )
      )}
    </span>
  );
}

// 사이드바 타이머 컴포넌트
function SidebarTimer() {
  const [inputMin, setInputMin] = useState(10);
  const [inputSec, setInputSec] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  const totalSeconds = inputMin * 60 + inputSec;

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setFinished(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = () => {
    if (timeLeft === null) setTimeLeft(totalSeconds);
    setFinished(false);
    setRunning(true);
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setFinished(false);
    setTimeLeft(null);
  };

  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const current = timeLeft !== null ? timeLeft : totalSeconds;
  const pct = timeLeft !== null ? ((totalSeconds - timeLeft) / totalSeconds) * 100 : 0;

  return (
    <div style={{ marginTop: "20px" }}>
      <p style={{ fontSize: "12px", fontWeight: "700", color: C.text, marginBottom: "12px", letterSpacing: "1px" }}>
        ⏱ 타이머
      </p>

      {/* 시간 입력 */}
      {!running && timeLeft === null && (
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
          <input
            type="number"
            min="0"
            max="99"
            value={inputMin}
            onChange={(e) => setInputMin(Number(e.target.value))}
            style={{
              width: "48px", padding: "6px 8px", borderRadius: "8px",
              border: `1.5px solid ${C.border}`, fontSize: "14px",
              fontWeight: "700", textAlign: "center", color: C.text,
              backgroundColor: C.bg, outline: "none",
            }}
          />
          <span style={{ fontSize: "13px", color: C.textMuted }}>분</span>
          <input
            type="number"
            min="0"
            max="59"
            value={inputSec}
            onChange={(e) => setInputSec(Number(e.target.value))}
            style={{
              width: "48px", padding: "6px 8px", borderRadius: "8px",
              border: `1.5px solid ${C.border}`, fontSize: "14px",
              fontWeight: "700", textAlign: "center", color: C.text,
              backgroundColor: C.bg, outline: "none",
            }}
          />
          <span style={{ fontSize: "13px", color: C.textMuted }}>초</span>
        </div>
      )}

      {/* 원형 타이머 */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
        <div style={{ position: "relative", width: "80px", height: "80px" }}>
          <svg width="80" height="80" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="40" cy="40" r="34" fill="none" stroke="#ebe7e0" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="34" fill="none"
              stroke={finished ? "#4caf50" : C.primary}
              strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 34}`}
              strokeDashoffset={`${2 * Math.PI * 34 * (1 - pct / 100)}`}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 0.5s" }}
            />
          </svg>
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: finished ? "20px" : "13px",
            fontWeight: "800", color: finished ? "#4caf50" : C.primaryDark,
            textAlign: "center",
          }}>
            {finished ? "✓" : fmt(current)}
          </div>
        </div>

        {finished && (
          <p style={{ fontSize: "12px", color: "#4caf50", fontWeight: "700" }}>완료! 🎉</p>
        )}

        <div style={{ display: "flex", gap: "8px" }}>
          {!running ? (
            <button
              onClick={start}
              style={{
                padding: "7px 18px", borderRadius: "999px", fontSize: "12px", fontWeight: "700",
                backgroundColor: C.primary, color: C.white, border: "none", cursor: "pointer",
              }}
            >
              {timeLeft === null ? "시작" : "재개"}
            </button>
          ) : (
            <button
              onClick={pause}
              style={{
                padding: "7px 18px", borderRadius: "999px", fontSize: "12px", fontWeight: "700",
                backgroundColor: C.white, color: C.primary,
                border: `1.5px solid ${C.primary}`, cursor: "pointer",
              }}
            >
              일시정지
            </button>
          )}
          <button
            onClick={reset}
            style={{
              padding: "7px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: "600",
              backgroundColor: "transparent", color: C.textMuted,
              border: `1.5px solid ${C.border}`, cursor: "pointer",
            }}
          >
            초기화
          </button>
        </div>
      </div>
    </div>
  );
}

const DIFFICULTY_COLOR = {
  초급: { bg: "#e8f5e9", text: "#2e7d32" },
  중급: { bg: "#fff3e0", text: "#e65100" },
  상급: { bg: "#fce4ec", text: "#c62828" },
};

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === Number(id));
  const [servings, setServings] = useState(recipe?.servings || 2);
  const [likedIds, setLikedIds] = useState([]);

  useEffect(() => {
    setLikedIds(JSON.parse(localStorage.getItem("likedRecipes") || "[]"));

    // 최근 본 레시피 저장
    const recent = JSON.parse(localStorage.getItem("recentRecipes") || "[]");
    const updated = [Number(id), ...recent.filter((i) => i !== Number(id))].slice(0, 10);
    localStorage.setItem("recentRecipes", JSON.stringify(updated));
  }, [id]);

  const toggleLike = () => {
    const updated = likedIds.includes(recipe.id)
      ? likedIds.filter((i) => i !== recipe.id)
      : [...likedIds, recipe.id];
    setLikedIds(updated);
    localStorage.setItem("likedRecipes", JSON.stringify(updated));
  };

  if (!recipe) return (
    <div style={{ padding: "80px 8vw", color: C.textMuted }}>레시피를 찾을 수 없어요.</div>
  );

  const ratio = servings / recipe.servings;

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      <Link to="/recipe" style={{
        fontSize: "14px", color: C.primary, textDecoration: "none",
        fontWeight: "600", display: "inline-block", marginBottom: "36px",
      }}>
        ← 레시피 목록으로
      </Link>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>

        {/* ── 왼쪽 메인 ── */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <img
            src={recipe.image}
            alt={recipe.title}
            style={{ width: "100%", height: "320px", objectFit: "cover", borderRadius: "20px", marginBottom: "28px" }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", flexWrap: "wrap" }}>
            <span style={{
              fontSize: "11px", fontWeight: "700",
              backgroundColor: DIFFICULTY_COLOR[recipe.difficulty].bg,
              color: DIFFICULTY_COLOR[recipe.difficulty].text,
              padding: "4px 12px", borderRadius: "999px",
            }}>
              {recipe.difficulty}
            </span>
            <span style={{
              fontSize: "11px", color: C.primary, fontWeight: "700",
              backgroundColor: C.primaryLight, padding: "4px 12px", borderRadius: "999px",
            }}>
              {recipe.category}
            </span>
            {recipe.flavor.map((f) => (
              <span key={f} style={{
                fontSize: "11px", color: C.textSub,
                backgroundColor: "#f3f0f8", padding: "4px 10px", borderRadius: "999px",
              }}>
                #{f}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
            <h1 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "900", color: C.text, letterSpacing: "-0.5px" }}>
              {recipe.title}
            </h1>
            <button onClick={toggleLike} style={{
              backgroundColor: likedIds.includes(recipe.id) ? C.primary : C.white,
              color: likedIds.includes(recipe.id) ? C.white : C.textMuted,
              border: `1.5px solid ${likedIds.includes(recipe.id) ? C.primary : C.border}`,
              borderRadius: "999px", padding: "10px 20px",
              fontSize: "14px", fontWeight: "700", cursor: "pointer", flexShrink: 0,
            }}>
              {likedIds.includes(recipe.id) ? "♥ 찜됨" : "♡ 찜하기"}
            </button>
          </div>

          <p style={{ fontSize: "15px", color: C.textSub, marginBottom: "32px", lineHeight: 1.7 }}>
            {recipe.description}
          </p>

          <div style={{ display: "flex", gap: "24px", marginBottom: "40px" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "11px", color: C.textMuted, marginBottom: "4px" }}>소요 시간</p>
              <p style={{ fontSize: "18px", fontWeight: "800", color: C.text }}>⏱ {recipe.time}분</p>
            </div>
            <div style={{ width: "1px", backgroundColor: C.border }} />
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "11px", color: C.textMuted, marginBottom: "4px" }}>기본 인원</p>
              <p style={{ fontSize: "18px", fontWeight: "800", color: C.text }}>👤 {recipe.servings}인분</p>
            </div>
          </div>

          {/* 재료 */}
          <div style={{
            backgroundColor: C.white, borderRadius: "20px",
            padding: "28px", marginBottom: "32px",
            boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: "800", color: C.text }}>🧂 재료</h2>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "13px", color: C.textMuted }}>인원수</span>
                <button
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  style={{
                    width: "32px", height: "32px", borderRadius: "999px",
                    border: `1.5px solid ${C.border}`, backgroundColor: C.white,
                    fontSize: "16px", cursor: "pointer", color: C.text,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >−</button>
                <span style={{ fontSize: "16px", fontWeight: "800", color: C.primaryDark, minWidth: "24px", textAlign: "center" }}>
                  {servings}
                </span>
                <button
                  onClick={() => setServings((s) => s + 1)}
                  style={{
                    width: "32px", height: "32px", borderRadius: "999px",
                    border: `1.5px solid ${C.border}`, backgroundColor: C.white,
                    fontSize: "16px", cursor: "pointer", color: C.text,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >+</button>
                <span style={{ fontSize: "13px", color: C.textMuted }}>인분</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {recipe.ingredients.map((ing, i) => {
                const amt = Math.round(ing.amount * ratio * 10) / 10;
                return (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "10px 0",
                    borderBottom: i < recipe.ingredients.length - 1 ? `1px solid ${C.border}` : "none",
                  }}>
                    <span style={{ fontSize: "15px", color: C.text }}>{ing.name}</span>
                    <span style={{ fontSize: "15px", fontWeight: "700", color: C.primaryDark }}>
                      {amt} {ing.unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 만드는 법 (타이머 없음) */}
          <div style={{
            backgroundColor: C.white, borderRadius: "20px",
            padding: "28px", marginBottom: "32px",
            boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
          }}>
            <h2 style={{ fontSize: "18px", fontWeight: "800", color: C.text, marginBottom: "24px" }}>
              👨‍🍳 만드는 법
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {recipe.steps.map((step, i) => (
                <div key={step.id} style={{ display: "flex", gap: "16px" }}>
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "999px",
                    backgroundColor: C.primary, color: C.white,
                    fontSize: "14px", fontWeight: "800",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: "2px",
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "15px", fontWeight: "700", color: C.text, marginBottom: "6px" }}>
                      {step.title}
                    </p>
                    <p style={{ fontSize: "14px", color: C.textSub, lineHeight: 1.7 }}>
                      <HighlightedText text={step.content} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 실수 방지 */}
          {recipe.mistake && (
            <div style={{
              backgroundColor: "#fff8f0",
              border: "1.5px solid #ffd8a8",
              borderRadius: "20px",
              padding: "24px",
              boxShadow: "0 2px 12px rgba(45,30,71,0.04)",
            }}>
              <h2 style={{ fontSize: "16px", fontWeight: "800", color: "#c85000", marginBottom: "14px" }}>
                ⚠️ 자주 하는 실수
              </h2>
              <p style={{ fontSize: "14px", color: "#8b3a00", marginBottom: "12px", fontWeight: "600" }}>
                😅 {recipe.mistake}
              </p>
              <div style={{ height: "1px", backgroundColor: "#ffd8a8", marginBottom: "12px" }} />
              <p style={{ fontSize: "14px", color: "#5c2d00", lineHeight: 1.75 }}>
                💡 {recipe.fix}
              </p>
            </div>
          )}
        </div>

        {/* ── 오른쪽 사이드바 (sticky) ── */}
        <div style={{
          width: "280px",
          flexShrink: 0,
          position: "sticky",
          top: "80px",
          alignSelf: "flex-start",
        }}>
          <div style={{
            backgroundColor: C.white,
            borderRadius: "20px",
            padding: "24px",
            boxShadow: "0 2px 16px rgba(45,30,71,0.08)",
          }}>
            <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "2px", marginBottom: "14px" }}>
              📋 레시피 요약
            </p>
            <h3 style={{ fontSize: "15px", fontWeight: "800", color: C.text, marginBottom: "16px" }}>
              {recipe.title}
            </h3>

            {/* 기본 정보 */}
            <div style={{
              display: "flex", gap: "10px", marginBottom: "16px",
              padding: "12px", backgroundColor: C.bg, borderRadius: "12px",
            }}>
              <div style={{ flex: 1, textAlign: "center" }}>
                <p style={{ fontSize: "10px", color: C.textMuted, marginBottom: "3px" }}>시간</p>
                <p style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{recipe.time}분</p>
              </div>
              <div style={{ width: "1px", backgroundColor: C.border }} />
              <div style={{ flex: 1, textAlign: "center" }}>
                <p style={{ fontSize: "10px", color: C.textMuted, marginBottom: "3px" }}>인원</p>
                <p style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{servings}인분</p>
              </div>
              <div style={{ width: "1px", backgroundColor: C.border }} />
              <div style={{ flex: 1, textAlign: "center" }}>
                <p style={{ fontSize: "10px", color: C.textMuted, marginBottom: "3px" }}>난이도</p>
                <p style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{recipe.difficulty}</p>
              </div>
            </div>

            {/* 재료 요약 */}
            <p style={{ fontSize: "11px", fontWeight: "700", color: C.textSub, marginBottom: "8px" }}>재료</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginBottom: "16px" }}>
              {recipe.ingredients.map((ing, i) => {
                const amt = Math.round(ing.amount * ratio * 10) / 10;
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", color: C.textSub }}>{ing.name}</span>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: C.text }}>{amt}{ing.unit}</span>
                  </div>
                );
              })}
            </div>

            {/* 단계 요약 */}
            <p style={{ fontSize: "11px", fontWeight: "700", color: C.textSub, marginBottom: "8px" }}>단계</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginBottom: "4px" }}>
              {recipe.steps.map((step, i) => (
                <div key={step.id} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                  <span style={{
                    width: "16px", height: "16px", borderRadius: "999px",
                    backgroundColor: C.primaryLight, color: C.primary,
                    fontSize: "9px", fontWeight: "800",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: "1px",
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ fontSize: "11px", color: C.textSub, lineHeight: 1.5 }}>{step.title}</span>
                </div>
              ))}
            </div>

            {/* 구분선 */}
            <div style={{ height: "1px", backgroundColor: C.border, margin: "16px 0" }} />

            {/* 타이머 */}
            <SidebarTimer />
          </div>
        </div>

      </div>
    </div>
  );
}
