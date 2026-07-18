import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("communityPosts") || "null");
    setPosts(stored || getDefaultPosts());
    setLikedPosts(JSON.parse(localStorage.getItem("likedPosts") || "[]"));
  }, []);

  const toggleLike = (id) => {
    const already = likedPosts.includes(id);
    const updatedLiked = already
      ? likedPosts.filter((i) => i !== id)
      : [...likedPosts, id];
    setLikedPosts(updatedLiked);
    localStorage.setItem("likedPosts", JSON.stringify(updatedLiked));

    const updatedPosts = posts.map((p) =>
      p.id === id ? { ...p, likes: already ? p.likes - 1 : p.likes + 1 } : p
    );
    setPosts(updatedPosts);
    localStorage.setItem("communityPosts", JSON.stringify(updatedPosts));
  };

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
        <div>
          <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "8px" }}>COMMUNITY</p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: "900", color: C.text, letterSpacing: "-1px" }}>
            베이킹 자랑 피드
          </h1>
          <p style={{ fontSize: "15px", color: C.textSub, marginTop: "8px" }}>완성한 베이킹을 자랑해보세요 📸</p>
        </div>
        <Link to="/community/write" style={{
          backgroundColor: C.primary, color: C.white,
          padding: "14px 28px", borderRadius: "999px",
          textDecoration: "none", fontSize: "14px", fontWeight: "700",
        }}>
          + 게시물 올리기
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
        {posts.map((post) => (
          <div key={post.id} style={{
            backgroundColor: C.white, borderRadius: "20px",
            overflow: "hidden", boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
          }}>
            {/* 이미지 */}
            <div style={{
              width: "100%", height: "220px",
              backgroundColor: C.primaryLight,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "64px", overflow: "hidden",
            }}>
              {post.image
                ? <img src={post.image} alt="완성샷" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <span>{post.avatar}</span>
              }
            </div>

            <div style={{ padding: "18px" }}>
              {/* 작성자 */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <div style={{
                  width: "32px", height: "32px", borderRadius: "999px",
                  backgroundColor: C.primaryLight,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                }}>
                  {post.avatar}
                </div>
                <div>
                  <p style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{post.author}</p>
                  <p style={{ fontSize: "11px", color: C.textMuted }}>{post.createdAt}</p>
                </div>
              </div>

              {/* 내용 */}
              <p style={{ fontSize: "13px", color: C.textSub, lineHeight: 1.7, marginBottom: "12px" }}>
                {post.content}
              </p>

              {/* 레시피 키워드 */}
              {post.recipeCategory && (
                <div style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
                  <span style={{
                    fontSize: "12px", backgroundColor: C.primaryLight, color: C.primary,
                    padding: "4px 12px", borderRadius: "999px", fontWeight: "700",
                  }}>
                    {post.recipeCategory}
                  </span>
                  {post.recipeDifficulty && (
                    <span style={{
                      fontSize: "12px", backgroundColor: C.primaryDark, color: C.white,
                      padding: "4px 12px", borderRadius: "999px", fontWeight: "700",
                    }}>
                      {post.recipeDifficulty}
                    </span>
                  )}
                </div>
              )}

              {/* 좋아요 */}
              <div style={{ display: "flex", justifyContent: "flex-end", borderTop: `1px solid ${C.border}`, paddingTop: "12px" }}>
                <button
                  onClick={() => toggleLike(post.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: "5px",
                    background: "none", border: "none", cursor: "pointer",
                    fontSize: "13px", fontWeight: "700",
                    color: likedPosts.includes(post.id) ? C.primary : C.textMuted,
                  }}
                >
                  {likedPosts.includes(post.id) ? "♥" : "♡"} {post.likes}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}