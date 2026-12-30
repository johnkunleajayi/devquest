import { useEffect, useState } from "react";
import { Flame, Trophy, CheckCircle2, Play, Award, LogOut, ChevronRight } from "lucide-react";
import { CodeEditor } from "./components/CodeEditor";
import { LivePreview } from "./components/LivePreview";
import { Onboarding } from "./components/Onboarding";
import { WEB_LESSONS, type Lesson } from "./lessons";
import { fetchRewards, saveProgress, type Badge } from "./api";

const DEMO_USER_ID = "demo-user";

export function App() {
  const [learnerName, setLearnerName] = useState<string | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [html, setHtml] = useState(WEB_LESSONS[0].starterHtml);
  const [css, setCss] = useState(WEB_LESSONS[0].starterCss);
  const [js, setJs] = useState(WEB_LESSONS[0].starterJs ?? "");
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(1);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const lesson: Lesson = WEB_LESSONS[currentLessonIndex];
  const isLessonCompleted = completedIds.includes(lesson.id);

  useEffect(() => {
    fetchRewards(DEMO_USER_ID)
      .then((data) => {
        setStreak(data.streak_days);
        setXp(data.total_xp);
        setBadges(data.badges);
      })
      .catch((err) => {
        console.error("Could not reach FastAPI backend:", err);
      });
  }, []);

  const handleSelectLesson = (index: number) => {
    const next = WEB_LESSONS[index];
    setCurrentLessonIndex(index);
    setHtml(next.starterHtml);
    setCss(next.starterCss);
    setJs(next.starterJs ?? "");
    setActiveTab(next.starterJs ? "js" : "html");
    setFeedback(null);
  };

  const handleCheckCode = async () => {
    const result = lesson.validate(html, css, js);

    if (result.ok) {
      if (!isLessonCompleted) {
        try {
          await saveProgress(DEMO_USER_ID, lesson.id, lesson.xp);
          setXp((prev) => prev + lesson.xp);
          setCompletedIds((prev) => [...prev, lesson.id]);
          setBadges((prev) =>
            prev.map((b) => {
              if (b.id === "first_line") return { ...b, earned: true };
              if (b.id === "html_hero" && completedIds.length + 1 >= WEB_LESSONS.length) {
                return { ...b, earned: true };
              }
              return b;
            })
          );
          setFeedback({
            ok: true,
            text: `${result.message} +${lesson.xp} XP saved to backend.`,
          });
        } catch {
          setFeedback({
            ok: false,
            text: "Code passed, but could not reach the FastAPI backend on port 8000.",
          });
        }
      } else {
        setFeedback({ ok: true, text: "Quest already completed. Feel free to keep experimenting." });
      }
    } else {
      setFeedback({ ok: false, text: result.message });
    }
  };

  if (!learnerName) {
    return (
      <Onboarding
        onComplete={(name) => {
          setLearnerName(name);
        }}
      />
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#09090b",
        color: "#fafafa",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Bar */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 18px",
          background: "#111113",
          borderBottom: "1px solid #27272a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "5px",
              background: "#fafafa",
              color: "#09090b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "12px",
            }}
          >
            D
          </div>
          <span style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            DevQuest
          </span>
          <span style={{ color: "#3f3f46" }}>/</span>
          <span style={{ fontSize: "12px", color: "#a1a1aa" }}>
            Web Engineering
          </span>
          <ChevronRight size={13} color="#52525b" />
          <span style={{ fontSize: "12px", color: "#fafafa", fontWeight: 500 }}>
            Quest {lesson.number}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "12px", color: "#71717a" }}>
            {learnerName}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#a1a1aa" }}>
            <Flame size={14} color="#e4e4e7" />
            <span>{streak}d</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#a1a1aa" }}>
            <Trophy size={14} color="#e4e4e7" />
            <span>{xp} XP</span>
          </div>
          <button
            onClick={handleCheckCode}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#fafafa",
              color: "#09090b",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "12px",
              cursor: "pointer",
            }}
          >
            <Play size={12} fill="#09090b" />
            Run Check
          </button>
          <button
            onClick={() => setLearnerName(null)}
            title="Switch user"
            style={{
              display: "flex",
              alignItems: "center",
              background: "transparent",
              color: "#71717a",
              border: "1px solid #27272a",
              padding: "6px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <LogOut size={13} />
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main
        style={{
          display: "grid",
          gridTemplateColumns: "290px 1fr 1fr",
          gap: "10px",
          flex: 1,
          padding: "10px",
          minHeight: 0,
        }}
      >
        {/* Left Sidebar: Quests, Instructions & Badges */}
        <section
          style={{
            background: "#111113",
            border: "1px solid #27272a",
            borderRadius: "8px",
            padding: "16px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* Quest Switcher */}
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "#71717a",
                marginBottom: "8px",
              }}
            >
              Curriculum
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {WEB_LESSONS.map((item, idx) => {
                const active = idx === currentLessonIndex;
                const done = completedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectLesson(idx)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 10px",
                      borderRadius: "6px",
                      border: `1px solid ${active ? "#3f3f46" : "transparent"}`,
                      background: active ? "#18181b" : "transparent",
                      color: active ? "#fafafa" : "#a1a1aa",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ color: "#52525b", fontFamily: "monospace", fontSize: "11px" }}>
                        0{item.number}
                      </span>
                      <span style={{ fontWeight: active ? 600 : 400 }}>{item.title}</span>
                    </span>
                    {done && <CheckCircle2 size={13} color="#10b981" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Lesson Instructions */}
          <div style={{ borderTop: "1px solid #27272a", paddingTop: "16px" }}>
            <div style={{ fontSize: "11px", color: "#71717a", marginBottom: "4px" }}>
              +{lesson.xp} XP
            </div>
            <h2 style={{ fontSize: "15px", fontWeight: 600, margin: "0 0 6px 0", letterSpacing: "-0.01em" }}>
              {lesson.title}
            </h2>
            <p style={{ fontSize: "12px", lineHeight: 1.6, color: "#a1a1aa", margin: "0 0 14px 0" }}>
              {lesson.description}
            </p>

            <div
              style={{
                padding: "12px",
                background: "#18181b",
                border: "1px solid #27272a",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: "6px", color: "#e4e4e7" }}>
                Requirements
              </div>
              <ul style={{ margin: 0, paddingLeft: "16px", color: "#a1a1aa", lineHeight: 1.6 }}>
                {lesson.goals.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>

            {feedback && (
              <div
                style={{
                  marginTop: "12px",
                  padding: "10px 12px",
                  borderRadius: "6px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  background: feedback.ok ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)",
                  border: `1px solid ${feedback.ok ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
                  color: feedback.ok ? "#6ee7b7" : "#fca5a5",
                }}
              >
                {feedback.ok && <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: "2px" }} />}
                <span>{feedback.text}</span>
              </div>
            )}
          </div>

          {/* Badges Section */}
          <div style={{ borderTop: "1px solid #27272a", paddingTop: "16px", marginTop: "auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "11px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "#71717a",
                marginBottom: "8px",
              }}
            >
              <Award size={13} color="#a1a1aa" />
              Badges
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "7px 10px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    background: badge.earned ? "rgba(16,185,129,0.08)" : "#18181b",
                    border: `1px solid ${badge.earned ? "rgba(16,185,129,0.35)" : "#27272a"}`,
                    color: badge.earned ? "#6ee7b7" : "#71717a",
                  }}
                >
                  <span>{badge.title}</span>
                  <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {badge.earned ? "Earned" : "Locked"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Middle: Code Editor */}
        <section
          style={{
            display: "flex",
            flexDirection: "column",
            border: "1px solid #27272a",
            borderRadius: "8px",
            overflow: "hidden",
            background: "#1e1e1e",
          }}
        >
          <div style={{ display: "flex", background: "#111113", borderBottom: "1px solid #27272a" }}>
            <button
              onClick={() => setActiveTab("html")}
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
                background: activeTab === "html" ? "#1e1e1e" : "transparent",
                color: activeTab === "html" ? "#fafafa" : "#71717a",
                borderBottom: activeTab === "html" ? "2px solid #fafafa" : "2px solid transparent",
              }}
            >
              index.html
            </button>
            <button
              onClick={() => setActiveTab("css")}
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
                background: activeTab === "css" ? "#1e1e1e" : "transparent",
                color: activeTab === "css" ? "#fafafa" : "#71717a",
                borderBottom: activeTab === "css" ? "2px solid #fafafa" : "2px solid transparent",
              }}
            >
              style.css
            </button>
            <button
              onClick={() => setActiveTab("js")}
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
                background: activeTab === "js" ? "#1e1e1e" : "transparent",
                color: activeTab === "js" ? "#fafafa" : "#71717a",
                borderBottom: activeTab === "js" ? "2px solid #fafafa" : "2px solid transparent",
              }}
            >
              script.js
            </button>
          </div>
          <div style={{ flex: 1, minHeight: 0 }}>
            {activeTab === "html" && (
              <CodeEditor language="html" value={html} onChange={setHtml} />
            )}
            {activeTab === "css" && (
              <CodeEditor language="css" value={css} onChange={setCss} />
            )}
            {activeTab === "js" && (
              <CodeEditor language="javascript" value={js} onChange={setJs} />
            )}
          </div>
        </section>

        {/* Right: Live Preview */}
        <section style={{ minHeight: 0 }}>
          <LivePreview html={html} css={css} js={js} />
        </section>
      </main>
    </div>
  );
}

export default App;
