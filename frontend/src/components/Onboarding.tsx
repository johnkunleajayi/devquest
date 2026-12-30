import React, { useState } from "react";
import { ArrowRight, Code2, Terminal, Cpu, Lock } from "lucide-react";
import { TRACKS } from "../lessons";

interface OnboardingProps {
  onComplete: (name: string, trackId: "web" | "python" | "java") => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<"web" | "python" | "java">("web");

  const canStart = name.trim().length > 0;

  const getIcon = (id: string) => {
    if (id === "web") return <Code2 size={18} />;
    if (id === "python") return <Terminal size={18} />;
    return <Cpu size={18} />;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canStart) return;
    onComplete(name.trim(), selectedTrack);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090b",
        color: "#fafafa",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "680px" }}>
        {/* Minimal Brand Mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "40px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
              background: "#fafafa",
              color: "#09090b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "14px",
            }}
          >
            D
          </div>
          <span style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            DevQuest
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 600,
            letterSpacing: "-0.03em",
            margin: "0 0 10px 0",
            lineHeight: 1.2,
          }}
        >
          Start building real software.
        </h1>
        <p style={{ fontSize: "15px", color: "#a1a1aa", margin: "0 0 36px 0", lineHeight: 1.6 }}>
          Self-paced, hands-on engineering tracks designed to take you from your first line of code to live projects.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <div style={{ marginBottom: "28px" }}>
            <label
              htmlFor="learner-name"
              style={{
                display: "block",
                fontSize: "12px",
                fontWeight: 500,
                color: "#a1a1aa",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              What should we call you?
            </label>
            <input
              id="learner-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "12px 14px",
                borderRadius: "8px",
                background: "#111113",
                border: "1px solid #27272a",
                color: "#fafafa",
                fontSize: "14px",
                outline: "none",
              }}
            />
          </div>

          {/* Track Selection */}
          <div style={{ marginBottom: "32px" }}>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#a1a1aa",
                marginBottom: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Choose your stack
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              {TRACKS.map((track) => {
                const isSelected = selectedTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    disabled={!track.available}
                    onClick={() => setSelectedTrack(track.id)}
                    style={{
                      textAlign: "left",
                      padding: "16px",
                      borderRadius: "10px",
                      background: isSelected ? "#18181b" : "#111113",
                      border: `1px solid ${isSelected ? "#fafafa" : "#27272a"}`,
                      color: track.available ? "#fafafa" : "#52525b",
                      cursor: track.available ? "pointer" : "not-allowed",
                      transition: "border-color 0.15s ease",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ color: track.available ? "#fafafa" : "#52525b" }}>
                        {getIcon(track.id)}
                      </span>
                      {!track.available && (
                        <span
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "10px",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            border: "1px solid #27272a",
                            color: "#71717a",
                          }}
                        >
                          <Lock size={10} /> Soon
                        </span>
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "2px" }}>
                        {track.name}
                      </div>
                      <div style={{ fontSize: "11px", color: track.available ? "#a1a1aa" : "#52525b" }}>
                        {track.stack}
                      </div>
                    </div>
                    <p style={{ fontSize: "12px", lineHeight: 1.5, margin: 0, color: track.available ? "#71717a" : "#3f3f46" }}>
                      {track.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action */}
          <button
            type="submit"
            disabled={!canStart}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 22px",
              borderRadius: "8px",
              border: "none",
              background: canStart ? "#fafafa" : "#27272a",
              color: canStart ? "#09090b" : "#71717a",
              fontSize: "14px",
              fontWeight: 600,
              cursor: canStart ? "pointer" : "not-allowed",
            }}
          >
            Enter Workspace
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};
