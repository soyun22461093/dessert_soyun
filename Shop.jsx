import { useState } from "react";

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

const SHOP_ITEMS = [
  {
    id: 1, category: "도구",
    name: "핸드믹서",
    desc: "크림화, 머랭 작업 필수 도구. 초보 베이커라면 반드시 필요해요.",
    price: "35,000원~",
    emoji: "🔌",
    tag: "필수템",
    link: "https://www.coupang.com/np/search?q=핸드믹서+베이킹",
  },
  {
    id: 2, category: "도구",
    name: "전자 저울",
    desc: "베이킹은 정확한 계량이 생명! g 단위까지 측정 가능한 전자저울.",
    price: "8,000원~",
    emoji: "⚖️",
    tag: "필수템",
    link: "https://www.coupang.com/np/search?q=전자저울+베이킹",
  },
  {
    id: 3, category: "도구",
    name: "실리콘 주걱",
    desc: "반죽을 자르듯 섞을 때 필수. 내열 실리콘 소재 추천.",
    price: "5,000원~",
    emoji: "🥄",
    tag: "기본템",
    link: "https://www.coupang.com/np/search?q=실리콘주걱+베이킹",
  },
  {
    id: 4, category: "도구",
    name: "오븐 온도계",
    desc: "오븐마다 실제 온도가 달라요. 정확한 온도 확인에 필수.",
    price: "6,000원~",
    emoji: "🌡️",
    tag: "추천템",
    link: "https://www.coupang.com/np/search?q=오븐온도계",
  },
  {
    id: 5, category: "도구",
    name: "짤주머니 + 깍지 세트",
    desc: "버터 쿠키, 마카롱, 케이크 데코에 필수. 다양한 깍지 포함 세트 추천.",
    price: "8,000원~",
    emoji: "🎀",
    tag: "추천템",
    link: "https://www.coupang.com/np/search?q=짤주머니+깍지세트",
  },
  {
    id: 6, category: "도구",
    name: "스크래퍼 (스패튜러)",
    desc: "반죽 정리, 케이크 아이싱에 필수. 스테인리스 추천.",
    price: "5,000원~",
    emoji: "🔪",
    tag: "기본템",
    link: "https://www.coupang.com/np/search?q=베이킹스크래퍼",
  },
  {
    id: 7, category: "도구",
    name: "실리콘 베이킹 매트",
    desc: "유산지 대신 반영구적으로 사용. 마카롱, 쿠키 굽기에 추천.",
    price: "10,000원~",
    emoji: "🟫",
    tag: "추천템",
    link: "https://www.coupang.com/np/search?q=실리콘베이킹매트",
  },
  {
    id: 8, category: "도구",
    name: "원형 케이크 틀",
    desc: "케이크, 치즈케이크, 무스케이크 제작에 필수. 분리형 추천.",
    price: "12,000원~",
    emoji: "⭕",
    tag: "기본템",
    link: "https://www.coupang.com/np/search?q=원형케이크틀+분리형",
  },
  {
    id: 9, category: "재료",
    name: "박력분",
    desc: "쿠키, 케이크, 마카롱 등 대부분의 베이킹에 사용. 강력분과 혼동 주의!",
    price: "3,500원~",
    emoji: "🌾",
    tag: "필수재료",
    link: "https://www.coupang.com/np/search?q=박력분+베이킹",
  },
  {
    id: 10, category: "재료",
    name: "무염버터",
    desc: "베이킹 레시피는 무염버터 기준. 가염버터와 구분해서 구매하세요.",
    price: "9,000원~",
    emoji: "🧈",
    tag: "필수재료",
    link: "https://www.coupang.com/np/search?q=무염버터+베이킹",
  },
  {
    id: 11, category: "재료",
    name: "아몬드가루",
    desc: "마카롱, 사블레, 랑그드샤에 필수. 고운 입자 제품 추천.",
    price: "12,000원~",
    emoji: "🥜",
    tag: "추천재료",
    link: "https://www.coupang.com/np/search?q=아몬드가루+베이킹",
  },
  {
    id: 12, category: "재료",
    name: "슈가파우더",
    desc: "입자가 고운 설탕. 버터 쿠키, 마카롱 등에 사용. 일반 설탕과 다름!",
    price: "4,000원~",
    emoji: "🍚",
    tag: "추천재료",
    link: "https://www.coupang.com/np/search?q=슈가파우더+제과",
  },
  {
    id: 13, category: "재료",
    name: "다크 초콜릿 청크",
    desc: "르뱅 쿠키, 브라우니에 필수. 코인형/청크형 다크 초콜릿 추천.",
    price: "8,000원~",
    emoji: "🍫",
    tag: "추천재료",
    link: "https://www.coupang.com/np/search?q=다크초콜릿청크+베이킹",
  },
  {
    id: 14, category: "재료",
    name: "말차가루 (제과용)",
    desc: "말차 쿠키, 마카롱에 사용. 음료용보다 제과용이 색이 선명해요.",
    price: "10,000원~",
    emoji: "🍵",
    tag: "추천재료",
    link: "https://www.coupang.com/np/search?q=말차가루+제과용",
  },
  {
    id: 15, category: "재료",
    name: "베이킹파우더",
    desc: "케이크, 머핀 팽창에 필수. 개봉 후 6개월 이내 사용 권장.",
    price: "3,000원~",
    emoji: "🫙",
    tag: "필수재료",
    link: "https://www.coupang.com/np/search?q=베이킹파우더",
  },
  {
    id: 16, category: "재료",
    name: "동물성 생크림",
    desc: "케이크 아이싱, 무스, 티라미수에 필수. 식물성보다 동물성 추천.",
    price: "5,000원~",
    emoji: "🥛",
    tag: "필수재료",
    link: "https://www.coupang.com/np/search?q=동물성생크림+베이킹",
  },
];

const CATEGORIES = ["전체", "도구", "재료"];
const TAGS = ["전체", "필수템", "추천템", "기본템", "필수재료", "추천재료"];

export default function Shop() {
  const [category, setCategory] = useState("전체");
  const [tag, setTag] = useState("전체");

  const filtered = SHOP_ITEMS.filter((item) => {
    const catOk = category === "전체" || item.category === category;
    const tagOk = tag === "전체" || item.tag === tag;
    return catOk && tagOk;
  });

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "8px" }}>
        BAKING SHOP
      </p>
      <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "900", color: C.text, marginBottom: "8px", letterSpacing: "-1px" }}>
        베이킹 상점
      </h1>
      <p style={{ fontSize: "15px", color: C.textSub, marginBottom: "8px" }}>
        베이킹에 필요한 도구와 재료를 모았어요 🛒
      </p>
      <p style={{ fontSize: "13px", color: C.textMuted, marginBottom: "40px" }}>
        구매 버튼을 누르면 쿠팡으로 이동해요.
      </p>

      <div style={{
        backgroundColor: C.white, borderRadius: "20px", padding: "20px 24px",
        marginBottom: "32px", boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
        display: "flex", flexDirection: "column", gap: "14px",
      }}>
        <FilterRow label="카테고리" options={CATEGORIES} value={category} onChange={setCategory} />
        <FilterRow label="태그" options={TAGS} value={tag} onChange={setTag} />
      </div>

      <p style={{ fontSize: "14px", color: C.textMuted, marginBottom: "24px" }}>
        총 <strong style={{ color: C.primaryDark }}>{filtered.length}개</strong>
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {filtered.map((item) => (
          <div key={item.id} style={{
            backgroundColor: C.white, borderRadius: "18px", padding: "22px",
            boxShadow: "0 2px 14px rgba(45,30,71,0.07)",
            display: "flex", flexDirection: "column", gap: "10px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontSize: "40px" }}>{item.emoji}</span>
              <span style={{
                fontSize: "10px", fontWeight: "700",
                backgroundColor: item.tag.includes("필수") ? "#fce4ec" : C.primaryLight,
                color: item.tag.includes("필수") ? "#c62828" : C.primary,
                padding: "3px 10px", borderRadius: "999px",
              }}>
                {item.tag}
              </span>
            </div>
            <span style={{
              fontSize: "10px", color: C.primary, fontWeight: "700",
              backgroundColor: C.primaryLight, padding: "2px 8px",
              borderRadius: "999px", width: "fit-content",
            }}>
              {item.category}
            </span>
            <h3 style={{ fontSize: "15px", fontWeight: "700", color: C.text, margin: 0 }}>
              {item.name}
            </h3>
            <p style={{ fontSize: "12px", color: C.textMuted, lineHeight: 1.6, flex: 1 }}>
              {item.desc}
            </p>
            <div style={{
              borderTop: `1px solid ${C.border}`, paddingTop: "12px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: "14px", fontWeight: "800", color: C.primaryDark }}>
                {item.price}
              </span>
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: C.primary, color: C.white,
                  padding: "7px 16px", borderRadius: "999px",
                  textDecoration: "none", fontSize: "12px", fontWeight: "700",
                }}
              >
                쿠팡 →
              </a>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: "60px", backgroundColor: C.primaryLight,
        borderRadius: "16px", padding: "20px 28px",
        display: "flex", alignItems: "center", gap: "12px",
      }}>
        <span style={{ fontSize: "24px" }}>💡</span>
        <p style={{ fontSize: "13px", color: C.primary, lineHeight: 1.7 }}>
          링크 클릭 시 쿠팡 검색 페이지로 이동합니다. 가격은 시기에 따라 변동될 수 있어요.
        </p>
      </div>

    </div>
  );
}

function FilterRow({ label, options, value, onChange }) {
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
              padding: "6px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: "600",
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