import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/data";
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

const DIFFICULTY_COLOR = {
  초급: { bg: "#e8f5e9", text: "#2e7d32" },
  중급: { bg: "#fff3e0", text: "#e65100" },
  상급: { bg: "#fce4ec", text: "#c62828" },
};

export default function MyPage() {
  const [likedIds, setLikedIds] = useState([]);
  const [savedGuideIds, setSavedGuideIds] = useState([]);
  const [recentRecipeIds, setRecentRecipeIds] = useState([]);
  const [allPosts, setAllPosts] = useState([]);
  const [likedPostIds, setLikedPostIds] = useState([]);
  const [activeTab, setActiveTab] = useState("찜한 레시피");

  useEffect(() => {
    setLikedIds(JSON.parse(localStorage.getItem("likedRecipes") || "[]"));
    setSavedGuideIds(JSON.parse(localStorage.getItem("savedGuides") || "[]"));
    setRecentRecipeIds(JSON.parse(localStorage.getItem("recentRecipes") || "[]"));
    setAllPosts(JSON.parse(localStorage.getItem("communityPosts") || "[]"));
    setLikedPostIds(JSON.parse(localStorage.getItem("likedPosts") || "[]"));
  }, []);

  const likedRecipes = recipes.filter((r) => likedIds.includes(r.id));
  const savedGuides = guideTerms.filter((g) => savedGuideIds.includes(g.id));
  const recentRecipes = recentRecipeIds
    .map((id) => recipes.find((r) => r.id === id))
    .filter(Boolean);

  const removeLike = (id) => {
    const updated = likedIds.filter((i) => i !== id);
    setLikedIds(updated);
    localStorage.setItem("likedRecipes", JSON.stringify(updated));
  };

  const removeGuide = (id) => {
    const updated = savedGuideIds.filter((i) => i !== id);
    setSavedGuideIds(updated);
    localStorage.setItem("savedGuides", JSON.stringify(updated));
  };

  const TABS = ["찜한 레시피", "저장한 가이드", "최근 본 레시피", "내가 쓴 글", "좋아요한 글"];

  return (
    <div style={{ backgroundColor: C.bg, minHeight: "100vh", padding: "60px 8vw 100px" }}>

      {/* 헤더 */}
      <p style={{ fontSize: "12px", color: C.primary, fontWeight: "700", letterSpacing: "3px", marginBottom: "10px" }}>
        MY PAGE
      </p>
      <h1 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: "900", color: C.text, marginBottom: "8px", letterSpacing: "-1px" }}>
        마이페이지
      </h1>
      <p style={{ fontSize: "15px", color: C.textSub, marginBottom: "40px" }}>
        저장한 레시피와 베이킹 가이드를 확인해요 🍞
      </p>

      {/* 요약 카드 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "14px", marginBottom: "48px" }}>
        {[
          { label: "찜한 레시피", count: likedRecipes.length, emoji: "❤️" },
          { label: "저장한 가이드", count: savedGuides.length, emoji: "🔖" },
          { label: "최근 본 레시피", count: recentRecipes.length, emoji: "🕐" },
          { label: "내가 쓴 글", count: allPosts.filter((p) => p.author === (localStorage.getItem("myNickname") || "")).length, emoji: "📝" },
          { label: "좋아요한 글", count: likedPostIds.length, emoji: "♥" },
        ].map((item) => (
          <div key={item.label} style={{
            backgroundColor: C.white, borderRadius: "18px", padding: "20px",
            boxShadow: "0 2px 12px rgba(45,30,71,0.07)", textAlign: "center",
          }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{item.emoji}</div>
            <div style={{ fontSize: "28px", fontWeight: "900", color: C.primaryDark, marginBottom: "4px" }}>
              {item.count}
            </div>
            <div style={{ fontSize: "11px", color: C.textMuted }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* 탭 */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "32px", flexWrap: "wrap" }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "10px 20px", borderRadius: "999px",
              border: activeTab === tab ? "none" : `1.5px solid ${C.border}`,
              backgroundColor: activeTab === tab ? C.primary : C.white,
              color: activeTab === tab ? C.white : C.textSub,
              fontWeight: "600", fontSize: "13px", cursor: "pointer",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── 찜한 레시피 ── */}
      {activeTab === "찜한 레시피" && (
        <div>
          {likedRecipes.length === 0 ? (
            <Empty emoji="❤️" text="아직 찜한 레시피가 없어요" sub="레시피 페이지에서 ♥를 눌러보세요" link="/recipe" linkText="레시피 보러 가기" />
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {likedRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onRemove={() => removeLike(recipe.id)} removeLabel="찜 해제" />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── 저장한 가이드 ── */}
      {activeTab === "저장한 가이드" && (
        <div>
          {savedGuides.length === 0 ? (
            <Empty emoji="🔖" text="저장한 가이드가 없어요" sub="베이킹 가이드에서 저장 버튼을 눌러보세요" link="/guide" linkText="가이드 보러 가기" />
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {savedGuides.map((item) => (
                <div key={item.id} style={{
                  backgroundColor: C.white, borderRadius: "16px", padding: "22px 26px",
                  display: "flex", alignItems: "center", gap: "18px",
                  boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
                }}>
                  <span style={{ fontSize: "32px" }}>{item.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <span style={{
                      fontSize: "11px", color: C.primary, fontWeight: "700",
                      backgroundColor: C.primaryLight, padding: "2px 10px",
                      borderRadius: "999px", display: "inline-block", marginBottom: "6px",
                    }}>
                      {item.tab}
                    </span>
                    <p style={{ fontSize: "16px", fontWeight: "700", color: C.text, marginBottom: "3px" }}>{item.term}</p>
                    <p style={{ fontSize: "13px", color: C.textMuted }}>{item.summary}</p>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <Link to={`/guide/${item.id}`} style={{ fontSize: "13px", color: C.primary, fontWeight: "700", textDecoration: "none" }}>
                      보기 →
                    </Link>
                    <button
                      onClick={() => removeGuide(item.id)}
                      style={{ fontSize: "12px", color: C.textMuted, background: "none", border: "none", cursor: "pointer" }}
                    >
                      삭제
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── 최근 본 레시피 ── */}
      {activeTab === "최근 본 레시피" && (
        <div>
          {recentRecipes.length === 0 ? (
            <Empty emoji="🕐" text="최근 본 레시피가 없어요" sub="레시피를 둘러보세요" link="/recipe" linkText="레시피 보러 가기" />
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {recentRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── 내가 쓴 글 ── */}
      {activeTab === "내가 쓴 글" && (
        <MyPostsTab allPosts={allPosts} setAllPosts={setAllPosts} />
      )}

      {/* ── 좋아요한 글 ── */}
      {activeTab === "좋아요한 글" && (
        <div>
          {likedPostIds.length === 0 ? (
            <Empty emoji="♥" text="좋아요한 글이 없어요" sub="커뮤니티에서 마음에 드는 글에 하트를 눌러보세요" link="/community" linkText="커뮤니티 보러 가기" />
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {allPosts.filter((p) => likedPostIds.includes(p.id)).map((post) => (
                <CommunityPostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RecipeCard({ recipe, onRemove, removeLabel }) {
  return (
    <div style={{
      backgroundColor: C.white, borderRadius: "20px",
      overflow: "hidden", boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
    }}>
      <img src={recipe.image} alt={recipe.title} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
      <div style={{ padding: "16px" }}>
        <div style={{ display: "flex", gap: "6px", marginBottom: "8px" }}>
          <span style={{
            fontSize: "10px", fontWeight: "700",
            backgroundColor: DIFFICULTY_COLOR[recipe.difficulty]?.bg || "#eee",
            color: DIFFICULTY_COLOR[recipe.difficulty]?.text || "#666",
            padding: "2px 8px", borderRadius: "999px",
          }}>
            {recipe.difficulty}
          </span>
          <span style={{
            fontSize: "10px", color: C.primary, fontWeight: "700",
            backgroundColor: C.primaryLight, padding: "2px 8px", borderRadius: "999px",
          }}>
            {recipe.category}
          </span>
        </div>
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: C.text, marginBottom: "4px" }}>
          {recipe.title}
        </h3>
        <p style={{ fontSize: "11px", color: C.textMuted, marginBottom: "12px", lineHeight: 1.5 }}>
          {recipe.description}
        </p>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderTop: `1px solid ${C.border}`, paddingTop: "10px",
        }}>
          <span style={{ fontSize: "11px", color: C.textMuted }}>⏱ {recipe.time}분</span>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link to={`/recipe/${recipe.id}`} style={{ fontSize: "12px", color: C.primary, fontWeight: "700", textDecoration: "none" }}>
              보기 →
            </Link>
            {onRemove && (
              <button onClick={onRemove} style={{ fontSize: "11px", color: C.textMuted, background: "none", border: "none", cursor: "pointer" }}>
                {removeLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MyPostsTab({ allPosts, setAllPosts }) {
  const myNickname = localStorage.getItem("myNickname") || "";
  const [nickname, setNickname] = useState(myNickname);
  const [confirmed, setConfirmed] = useState(!!myNickname);

  const myPosts = allPosts.filter((p) => p.author === nickname);

  const deletePost = (id) => {
    const updated = allPosts.filter((p) => p.id !== id);
    setAllPosts(updated);
    localStorage.setItem("communityPosts", JSON.stringify(updated));
  };

  if (!confirmed) {
    return (
      <div style={{
        backgroundColor: C.white, borderRadius: "20px", padding: "40px",
        boxShadow: "0 2px 12px rgba(45,30,71,0.06)", maxWidth: "400px",
      }}>
        <p style={{ fontSize: "16px", fontWeight: "700", color: C.text, marginBottom: "16px" }}>
          게시글 작성 시 사용한 닉네임을 입력해주세요
        </p>
        <input
          type="text"
          placeholder="닉네임"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          style={{
            width: "100%", padding: "12px 16px", borderRadius: "12px",
            border: `1.5px solid ${C.border}`, fontSize: "14px",
            color: C.text, backgroundColor: C.bg, outline: "none",
            boxSizing: "border-box", marginBottom: "12px",
          }}
        />
        <button
          onClick={() => { localStorage.setItem("myNickname", nickname); setConfirmed(true); }}
          style={{
            width: "100%", padding: "12px", backgroundColor: C.primary,
            color: C.white, border: "none", borderRadius: "12px",
            fontSize: "14px", fontWeight: "700", cursor: "pointer",
          }}
        >
          확인
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <p style={{ fontSize: "14px", color: C.textMuted }}>
          <strong style={{ color: C.primaryDark }}>{nickname}</strong> 님의 게시글 {myPosts.length}개
        </p>
        <button
          onClick={() => { setConfirmed(false); localStorage.removeItem("myNickname"); }}
          style={{ fontSize: "12px", color: C.textMuted, background: "none", border: "none", cursor: "pointer" }}
        >
          닉네임 변경
        </button>
      </div>
      {myPosts.length === 0 ? (
        <Empty emoji="📝" text="작성한 게시글이 없어요" sub="커뮤니티에서 베이킹을 자랑해보세요" link="/community/write" linkText="글 쓰러 가기" />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {myPosts.map((post) => (
            <div key={post.id} style={{
              backgroundColor: C.white, borderRadius: "16px", padding: "20px 24px",
              display: "flex", gap: "16px", alignItems: "flex-start",
              boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
            }}>
              <div style={{
                width: "60px", height: "60px", borderRadius: "12px",
                backgroundColor: C.primaryLight, flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px", overflow: "hidden",
              }}>
                {post.image
                  ? <img src={post.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : post.avatar
                }
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                  {post.recipeCategory && (
                    <span style={{
                      fontSize: "11px", backgroundColor: C.primaryLight, color: C.primary,
                      padding: "2px 10px", borderRadius: "999px", fontWeight: "700",
                    }}>
                      {post.recipeCategory}
                    </span>
                  )}
                  {post.recipeDifficulty && (
                    <span style={{
                      fontSize: "11px", backgroundColor: C.primaryDark, color: C.white,
                      padding: "2px 10px", borderRadius: "999px", fontWeight: "700",
                    }}>
                      {post.recipeDifficulty}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: "13px", color: C.textSub, lineHeight: 1.6, marginBottom: "6px" }}>
                  {post.content}
                </p>
                <p style={{ fontSize: "11px", color: C.textMuted }}>{post.createdAt} · ♥ {post.likes}</p>
              </div>
              <button
                onClick={() => deletePost(post.id)}
                style={{
                  fontSize: "12px", color: "#e57373",
                  border: `1px solid #e57373`, borderRadius: "8px",
                  padding: "4px 10px", cursor: "pointer", background: "none", flexShrink: 0,
                }}
              >
                삭제
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CommunityPostCard({ post }) {
  return (
    <div style={{
      backgroundColor: C.white, borderRadius: "20px",
      overflow: "hidden", boxShadow: "0 2px 16px rgba(45,30,71,0.07)",
    }}>
      <div style={{
        width: "100%", height: "160px", backgroundColor: C.primaryLight,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "48px", overflow: "hidden",
      }}>
        {post.image
          ? <img src={post.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : post.avatar
        }
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
          <span style={{ fontSize: "13px", fontWeight: "700", color: C.text }}>{post.author}</span>
          <span style={{ fontSize: "11px", color: C.textMuted }}>{post.createdAt}</span>
        </div>
        <p style={{ fontSize: "12px", color: C.textSub, lineHeight: 1.6, marginBottom: "10px" }}>
          {post.content}
        </p>
        <div style={{ display: "flex", gap: "6px" }}>
          {post.recipeCategory && (
            <span style={{
              fontSize: "11px", backgroundColor: C.primaryLight, color: C.primary,
              padding: "2px 10px", borderRadius: "999px", fontWeight: "700",
            }}>
              {post.recipeCategory}
            </span>
          )}
          {post.recipeDifficulty && (
            <span style={{
              fontSize: "11px", backgroundColor: C.primaryDark, color: C.white,
              padding: "2px 10px", borderRadius: "999px", fontWeight: "700",
            }}>
              {post.recipeDifficulty}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Empty({ emoji, text, sub, link, linkText }) {
  return (
    <div style={{
      textAlign: "center", padding: "80px 20px",
      backgroundColor: C.white, borderRadius: "20px",
      boxShadow: "0 2px 12px rgba(45,30,71,0.06)",
    }}>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>{emoji}</div>
      <p style={{ fontSize: "18px", fontWeight: "700", color: C.text, marginBottom: "8px" }}>{text}</p>
      <p style={{ fontSize: "14px", color: C.textMuted, marginBottom: "28px" }}>{sub}</p>
      <Link to={link} style={{
        backgroundColor: C.primary, color: C.white,
        padding: "12px 28px", borderRadius: "999px",
        textDecoration: "none", fontSize: "14px", fontWeight: "700",
      }}>
        {linkText}
      </Link>
    </div>
  );
}