import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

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

const RECIPE_KEYWORDS = {
  쿠키: ["초급", "중급", "상급"],
  케이크: ["초급", "중급", "상급"],
  마카롱: ["중급", "상급"],
  빵: ["초급", "중급", "상급"],
  구움과자: ["초급", "중급", "상급"],
};

const AVATARS = ["🧁", "🍪", "🎂", "🍰", "🥐", "🍩", "🍫", "🥧"];

export default function CommunityWrite() {
  const navigate = useNavigate();
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [avatar] = useState(AVATARS[Math.floor(Math.random() * AVATARS.length)]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setSelectedDifficulty(null);
  };

  const handleSubmit = () => {
    if (!author.trim()) { alert("닉네임을 입력해줘요!"); return; }
    if (!content.trim()) { alert("내용을 입력해줘요!"); return; }
    if (!selectedCategory || !selectedDifficulty) { alert("레시피 키워드를 선택해줘요!"); return; }

    const stored = JSON.parse(localStorage.getItem("communityPosts") || "null");
    const existing = stored || getDefaultPosts();

    const newPost = {
      id: Date.now(),
      author: author.trim(),
      avatar,
      image: imagePreview,
      content: content.trim(),
      recipeCategory: selectedCategory,
      recipeDifficulty: selectedDifficulty,
      likes: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };

    const updated = [newPost, ...existing];
    localStorage.setItem("communityPosts", JSON.stringify(updated));
    navigate("/community");
  };

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>
      <Link to="/community" style={{
        fontSize: "14px", color: C.primary, textDecoration: "none",
        fontWeight: "600", display: "inline-block", marginBottom: "36px",
      }}>
        ← 커뮤니티로 돌아가기
      </Link>

      <div style={{ maxWidth: "600px" }}>
        <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "8px" }}>
          COMMUNITY
        </p>
        <h1 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "900", color: C.text, marginBottom: "32px", letterSpacing: "-1px" }}>
          베이킹 자랑하기 📸
        </h1>

        <div style={{
          backgroundColor: C.white, borderRadius: "24px", padding: "36px",
          boxShadow: "0 2px 20px rgba(45,30,71,0.08)",
          display: "flex", flexDirection: "column", gap: "24px",
        }}>

          {/* 닉네임 */}
          <div>
            <label style={{ fontSize: "13px", fontWeight: "700", color: C.text, display: "block", marginBottom: "8px" }}>
              닉네임 *
            </label>
            <input
              type="text"
              placeholder="닉네임을 입력하세요"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px", borderRadius: "12px",
                border: `1.5px solid ${C.border}`, fontSize: "14px",
                color: C.text, backgroundColor: C.bg, outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* 이미지 */}
          <div>
            <label style={{ fontSize: "13px", fontWeight: "700", color: C.text, display: "block", marginBottom: "8px" }}>
              완성 사진
            </label>
            <div
              onClick={() => document.getElementById("imageInput").click()}
              style={{
                width: "100%", height: "200px", borderRadius: "16px",
                border: `2px dashed ${C.border}`, backgroundColor: C.bg,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", overflow: "hidden",
              }}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="미리보기" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "36px", marginBottom: "8px" }}>📷</div>
                  <p style={{ fontSize: "13px", color: C.textMuted }}>클릭해서 사진 추가</p>
                </div>
              )}
            </div>
            <input id="imageInput" type="file" accept="image/*" onChange={handleImageChange} style={{ display: "none" }} />
          </div>

          {/* 레시피 키워드 */}
          <div>
            <label style={{ fontSize: "13px", fontWeight: "700", color: C.text, display: "block", marginBottom: "12px" }}>
              레시피 키워드 * <span style={{ fontSize: "11px", color: C.textMuted, fontWeight: "400" }}>(카테고리 → 난이도 순서로 선택)</span>
            </label>

            {/* 카테고리 선택 */}
            <p style={{ fontSize: "12px", color: C.textMuted, marginBottom: "8px" }}>카테고리</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
              {Object.keys(RECIPE_KEYWORDS).map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  style={{
                    padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: "600",
                    border: "none", cursor: "pointer",
                    backgroundColor: selectedCategory === cat ? C.primary : C.primaryLight,
                    color: selectedCategory === cat ? C.white : C.primary,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* 난이도 선택 */}
            {selectedCategory && (
              <>
                <p style={{ fontSize: "12px", color: C.textMuted, marginBottom: "8px" }}>난이도</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                  {RECIPE_KEYWORDS[selectedCategory].map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      style={{
                        padding: "7px 16px", borderRadius: "999px", fontSize: "13px", fontWeight: "600",
                        border: "none", cursor: "pointer",
                        backgroundColor: selectedDifficulty === diff ? C.primaryDark : C.bg,
                        color: selectedDifficulty === diff ? C.white : C.textSub,
                        border: selectedDifficulty === diff ? "none" : `1.5px solid ${C.border}`,
                      }}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* 선택된 키워드 미리보기 */}
            {selectedCategory && selectedDifficulty && (
              <div style={{ display: "flex", gap: "6px" }}>
                <span style={{
                  fontSize: "12px", backgroundColor: C.primaryLight, color: C.primary,
                  padding: "4px 12px", borderRadius: "999px", fontWeight: "700",
                }}>
                  {selectedCategory}
                </span>
                <span style={{
                  fontSize: "12px", backgroundColor: C.primaryDark, color: C.white,
                  padding: "4px 12px", borderRadius: "999px", fontWeight: "700",
                }}>
                  {selectedDifficulty}
                </span>
              </div>
            )}
          </div>

          {/* 내용 */}
          <div>
            <label style={{ fontSize: "13px", fontWeight: "700", color: C.text, display: "block", marginBottom: "8px" }}>
              내용 *
            </label>
            <textarea
              placeholder="베이킹 후기나 팁을 공유해보세요 😊"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              style={{
                width: "100%", padding: "12px 16px", borderRadius: "12px",
                border: `1.5px solid ${C.border}`, fontSize: "14px",
                color: C.text, backgroundColor: C.bg, outline: "none",
                resize: "vertical", boxSizing: "border-box", lineHeight: 1.7,
                fontFamily: "sans-serif",
              }}
            />
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: "100%", padding: "16px",
              backgroundColor: C.primary, color: C.white,
              border: "none", borderRadius: "12px",
              fontSize: "15px", fontWeight: "700", cursor: "pointer",
            }}
          >
            게시물 올리기 🍞
          </button>
        </div>
      </div>
    </div>
  );
}

function getDefaultPosts() {
  return [
    {
      id: 1, author: "베이킹러버", avatar: "🧁", image: null,
      content: "드디어 성공한 초코칩 쿠키 🍪 버터를 실온으로 맞추는 게 진짜 중요하더라고요.",
      recipeCategory: "쿠키", recipeDifficulty: "초급", likes: 34, createdAt: "2025-06-01",
    },
    {
      id: 2, author: "달콤한하루", avatar: "🍓", image: null,
      content: "딸기 생크림 케이크 도전했어요 🍓 생각보다 어렵지 않아요!",
      recipeCategory: "케이크", recipeDifficulty: "초급", likes: 21, createdAt: "2025-06-03",
    },
    {
      id: 3, author: "말차좋아", avatar: "🍵", image: null,
      content: "말차 쿠키 처음 만들었는데 색이 예쁘게 나왔어요 💚",
      recipeCategory: "쿠키", recipeDifficulty: "초급", likes: 18, createdAt: "2025-06-05",
    },
  ];
}