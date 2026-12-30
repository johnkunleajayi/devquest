import React, { useMemo } from "react";
import { ExternalLink } from "lucide-react";

interface LivePreviewProps {
  html: string;
  css: string;
  js?: string;
}

export const LivePreview: React.FC<LivePreviewProps> = ({ html, css, js = "" }) => {
  const combinedCode = useMemo(() => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevQuest Live Preview</title>
  <style>${css}</style>
</head>
<body>
  ${html}
  <script>${js}</script>
</body>
</html>`;
  }, [html, css, js]);

  const handleOpenInNewTab = () => {
    const blob = new Blob([combinedCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        border: "1px solid #27272a",
        borderRadius: "8px",
        overflow: "hidden",
        background: "#09090b",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          background: "#111113",
          color: "#a1a1aa",
          borderBottom: "1px solid #27272a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ display: "flex", gap: "5px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3f3f46" }} />
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3f3f46" }} />
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3f3f46" }} />
          </div>
          <span
            style={{
              fontSize: "11px",
              fontFamily: "monospace",
              background: "#18181b",
              border: "1px solid #27272a",
              padding: "2px 8px",
              borderRadius: "4px",
              color: "#71717a",
            }}
          >
            preview://devquest.local
          </span>
        </div>

        <button
          onClick={handleOpenInNewTab}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "11px",
            fontWeight: 500,
            background: "#18181b",
            color: "#e4e4e7",
            border: "1px solid #27272a",
            padding: "4px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          title="Open in full browser tab like localhost"
        >
          <ExternalLink size={12} />
          Open in Tab
        </button>
      </div>

      <iframe
        title="Live Preview"
        srcDoc={combinedCode}
        sandbox="allow-scripts allow-modals"
        style={{ width: "100%", height: "100%", border: "none", background: "#09090b" }}
      />
    </div>
  );
};
