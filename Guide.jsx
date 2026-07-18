import { useState } from "react";
import { Link } from "react-router-dom";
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

const TABS = ["전체", "초보자", "베이킹 용어", "베이킹 위키", "문제 발생"];

export default function Guide() {
  const [activeTab, setActiveTab] = useState("전체");

  const filtered = activeTab === "전체"
    ? guideTerms
    : guideTerms.filter((g) => g.tab === activeTab);

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      {/* 헤더 */}
      <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "10px" }}>
        BAKING GUIDE
      </p>
      <h1 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: "900", color: C.text, marginBottom: "12px", letterSpacing: "-1px" }}>
        베이킹 가이드
      </h1>
      <p style={{ fontSize: "15px", color: C.textSub, marginBottom: "48px", lineHeight: 1.7 }}>
        초보자도 쉽게 이해할 수 있는 베이킹 팁과 용어를 모았어요 🧁
      </p>

      {/* 탭 */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "40px", flexWrap: "wrap" }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: activeTab === tab ? "none" : `1.5px solid ${C.border}`,
              backgroundColor: activeTab === tab ? C.primary : C.white,
              color: activeTab === tab ? C.white : C.textSub,
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 카드 그리드 */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "22px",
      }}>
        {filtered.map((item) => (
          <Link
            key={item.id}
            to={`/guide/${item.id}`}
            style={{ textDecoration: "none" }}
          >
            <div style={{
              backgroundColor: C.white,
              borderRadius: "20px",
              padding: "26px",
              boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
              cursor: "pointer",
              transition: "transform 0.15s",
              height: "100%",
              boxSizing: "border-box",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ fontSize: "36px", marginBottom: "14px" }}>{item.emoji}</div>
              <span style={{
                fontSize: "11px",
                color: C.primary,
                fontWeight: "700",
                backgroundColor: C.primaryLight,
                padding: "3px 10px",
                borderRadius: "999px",
                marginBottom: "10px",
                display: "inline-block",
              }}>
                {item.tab} · {item.category}
              </span>
              <h3 style={{ fontSize: "17px", fontWeight: "700", color: C.text, margin: "10px 0 8px", lineHeight: 1.35 }}>
                {item.term}
              </h3>
              <p style={{ fontSize: "13px", color: C.textMuted, lineHeight: 1.65 }}>
                {item.summary}
              </p>
              <div style={{ marginTop: "18px", fontSize: "13px", color: C.primary, fontWeight: "600" }}>
                자세히 보기 →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}