import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { guideTerms } from "../data/data";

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

export default function GuideDetail() {
  const { id } = useParams();
  const item = guideTerms.find((g) => g.id === Number(id));
  const [saved, setSaved] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState(0);

  useEffect(() => {
  const stored = JSON.parse(localStorage.getItem("savedGuides") || "[]");
  setSaved(stored.includes(Number(id)));
  setActiveSubTab(0);

  // 최근 본 기록 저장 (최대 10개)
  const recent = JSON.parse(localStorage.getItem("recentGuides") || "[]");
  const updated = [Number(id), ...recent.filter((i) => i !== Number(id))].slice(0, 10);
  localStorage.setItem("recentGuides", JSON.stringify(updated));
}, [id]);

  const toggleSave = () => {
    const stored = JSON.parse(localStorage.getItem("savedGuides") || "[]");
    const updated = stored.includes(item.id)
      ? stored.filter((i) => i !== item.id)
      : [...stored, item.id];
    localStorage.setItem("savedGuides", JSON.stringify(updated));
    setSaved(!saved);
  };

  if (!item) return (
    <div style={{ padding: "80px 8vw", color: C.textMuted }}>항목을 찾을 수 없어요.</div>
  );

  const related = guideTerms
    .filter((g) => g.tab === item.tab && g.id !== item.id)
    .slice(0, 3);

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      <Link to="/guide" style={{
        fontSize: "14px", color: C.primary, textDecoration: "none",
        fontWeight: "600", display: "inline-block", marginBottom: "36px",
      }}>
        ← 베이킹 가이드로 돌아가기
      </Link>

      <div style={{
        backgroundColor: C.white, borderRadius: "24px", padding: "48px",
        boxShadow: "0 4px 24px rgba(45,30,71,0.08)", maxWidth: "720px",
      }}>
        {/* 상단 이모지 + 저장 버튼 */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <div style={{ fontSize: "52px" }}>{item.emoji}</div>
          <button onClick={toggleSave} style={{
            padding: "10px 22px", borderRadius: "999px",
            border: saved ? "none" : `1.5px solid ${C.border}`,
            backgroundColor: saved ? C.primary : C.white,
            color: saved ? C.white : C.textSub,
            fontWeight: "600", fontSize: "14px", cursor: "pointer",
          }}>
            {saved ? "✓ 저장됨" : "🔖 마이페이지에 저장"}
          </button>
        </div>

        <span style={{
          fontSize: "12px", color: C.primary, fontWeight: "700",
          backgroundColor: C.primaryLight, padding: "4px 12px",
          borderRadius: "999px", display: "inline-block",
        }}>
          {item.tab} · {item.category}
        </span>

        <h1 style={{
          fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "900",
          color: C.text, margin: "16px 0 12px", letterSpacing: "-0.5px",
        }}>
          {item.term}
        </h1>

        <p style={{ fontSize: "16px", color: C.primary, fontWeight: "600", marginBottom: "28px" }}>
          {item.summary}
        </p>

        <div style={{ height: "1px", backgroundColor: C.border, marginBottom: "28px" }} />

        {/* 서브탭이 있는 경우 (버터 완전 정복 등) */}
        {item.subTabs ? (
          <div>
            {/* 서브탭 버튼 */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "28px", flexWrap: "wrap" }}>
              {item.subTabs.map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSubTab(idx)}
                  style={{
                    padding: "9px 20px", borderRadius: "999px",
                    border: activeSubTab === idx ? "none" : `1.5px solid ${C.border}`,
                    backgroundColor: activeSubTab === idx ? C.primary : C.white,
                    color: activeSubTab === idx ? C.white : C.textSub,
                    fontWeight: "600", fontSize: "14px", cursor: "pointer",
                  }}
                >
                  {sub.label}
                </button>
              ))}
            </div>
            {/* 서브탭 내용 */}
            <p style={{
              fontSize: "16px", color: C.textSub, lineHeight: 2, whiteSpace: "pre-line",
              backgroundColor: C.bg, borderRadius: "16px", padding: "24px",
            }}>
              {item.subTabs[activeSubTab].content}
            </p>
          </div>
        ) : (
          <p style={{ fontSize: "16px", color: C.textSub, lineHeight: 2, whiteSpace: "pre-line" }}>
            {item.description}
          </p>
        )}
      </div>

      {/* 관련 항목 */}
      {related.length > 0 && (
        <div style={{ marginTop: "60px", maxWidth: "720px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: C.text, marginBottom: "20px" }}>
            같이 읽으면 좋아요
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {related.map((r) => (
              <Link key={r.id} to={`/guide/${r.id}`} style={{ textDecoration: "none" }}>
                <div style={{
                  backgroundColor: C.white, borderRadius: "14px", padding: "18px 22px",
                  display: "flex", alignItems: "center", gap: "16px",
                  boxShadow: "0 2px 10px rgba(45,30,71,0.06)",
                }}>
                  <span style={{ fontSize: "26px" }}>{r.emoji}</span>
                  <div>
                    <p style={{ fontSize: "15px", fontWeight: "700", color: C.text, marginBottom: "3px" }}>{r.term}</p>
                    <p style={{ fontSize: "12px", color: C.textMuted }}>{r.summary}</p>
                  </div>
                  <span style={{ marginLeft: "auto", color: C.primary, fontSize: "16px" }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}