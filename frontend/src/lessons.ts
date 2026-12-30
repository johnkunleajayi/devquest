export interface Lesson {
  id: string;
  track: "web" | "python" | "java";
  number: number;
  title: string;
  subtitle: string;
  xp: number;
  description: string;
  goals: string[];
  starterHtml: string;
  starterCss: string;
  starterJs?: string;
  validate: (html: string, css: string, js: string) => { ok: boolean; message: string };
}

export const TRACKS = [
  {
    id: "web" as const,
    name: "Web Engineering",
    stack: "HTML · CSS · JavaScript",
    description: "Build real, responsive websites and interactive interfaces right in the browser.",
    available: true,
  },
  {
    id: "python" as const,
    name: "Python Systems",
    stack: "Python",
    description: "Master core logic, automation, algorithms, and data handling.",
    available: false,
  },
  {
    id: "java" as const,
    name: "Application Architecture",
    stack: "Java",
    description: "Learn object-oriented design and scalable backend engineering.",
    available: false,
  },
];

export const WEB_LESSONS: Lesson[] = [
  {
    id: "web-quest-1",
    track: "web",
    number: 1,
    title: "Structure & Semantics",
    subtitle: "Build your first profile card",
    xp: 50,
    description:
      "Every website begins with clean HTML structure. Update the heading with your name and include a call-to-action button.",
    goals: [
      "Include an <h1> heading with text",
      "Include a <p> description paragraph",
      "Include a <button> element",
    ],
    starterHtml: `<div class="card">
  <h1>Your Name</h1>
  <p>Software developer in training at DevQuest.</p>
  <button>View Portfolio</button>
</div>`,
    starterCss: `body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  background: #09090b;
  color: #fafafa;
}

.card {
  width: 340px;
  background: #111113;
  border: 1px solid #27272a;
  padding: 32px;
  border-radius: 12px;
}

h1 {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px 0;
  letter-spacing: -0.02em;
}

p {
  font-size: 14px;
  line-height: 1.6;
  color: #a1a1aa;
  margin: 0 0 20px 0;
}

button {
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #fafafa;
  color: #09090b;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}`,
    starterJs: "",
    validate: (html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const h1 = doc.querySelector("h1")?.textContent?.trim();
      const p = doc.querySelector("p")?.textContent?.trim();
      const btn = doc.querySelector("button");
      if (h1 && p && btn) {
        return { ok: true, message: "Passed. Clean HTML structure verified." };
      }
      return {
        ok: false,
        message: "Ensure your HTML includes an <h1>, a <p>, and a <button>.",
      };
    },
  },
  {
    id: "web-quest-2",
    track: "web",
    number: 2,
    title: "Visual Styling with CSS",
    subtitle: "Design a status badge and accent",
    xp: 75,
    description:
      "Use CSS to establish visual hierarchy. Add a subtle border or background color to highlight your featured tag.",
    goals: [
      "Keep a .badge element inside your HTML",
      "Style .badge in style.css with a background or border property",
      "Customize the card title",
    ],
    starterHtml: `<div class="card">
  <span class="badge">Available for projects</span>
  <h1>Product Designer & Dev</h1>
  <p>Focused on clean interfaces and fast web experiences.</p>
</div>`,
    starterCss: `body {
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  background: #09090b;
  color: #fafafa;
}

.card {
  width: 340px;
  background: #111113;
  border: 1px solid #27272a;
  padding: 32px;
  border-radius: 12px;
}

.badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  background: #18181b;
  border: 1px solid #27272a;
  color: #e4e4e7;
  margin-bottom: 16px;
}

h1 {
  font-size: 20px;
  margin: 0 0 8px 0;
}

p {
  font-size: 14px;
  color: #a1a1aa;
  margin: 0;
}`,
    starterJs: "",
    validate: (html, css) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const badge = doc.querySelector(".badge");
      const hasStyle =
        css.includes(".badge") &&
        (css.includes("background") || css.includes("border"));
      if (badge && hasStyle) {
        return { ok: true, message: "Passed. Your .badge styling is live." };
      }
      return {
        ok: false,
        message: "Make sure .badge exists in HTML and has background or border CSS.",
      };
    },
  },
  {
    id: "web-quest-3",
    track: "web",
    number: 3,
    title: "Layout with Flexbox",
    subtitle: "Build a horizontal metrics bar",
    xp: 100,
    description:
      "Modern interfaces rely on Flexbox to align items cleanly. Use display: flex on .stats to place the three metrics side by side.",
    goals: [
      "Include a .stats container with 3 .stat items",
      "Use display: flex inside .stats in style.css",
    ],
    starterHtml: `<div class="card">
  <h1>Developer Overview</h1>
  <div class="stats">
    <div class="stat"><strong>12</strong><span>Projects</span></div>
    <div class="stat"><strong>3</strong><span>Quests</span></div>
    <div class="stat"><strong>225</strong><span>XP</span></div>
  </div>
</div>`,
    starterCss: `body {
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  background: #09090b;
  color: #fafafa;
}

.card {
  width: 380px;
  background: #111113;
  border: 1px solid #27272a;
  padding: 28px;
  border-radius: 12px;
}

h1 {
  font-size: 18px;
  margin: 0 0 20px 0;
}

.stats {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.stat {
  flex: 1;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 8px;
  padding: 14px;
  text-align: center;
}

.stat strong {
  display: block;
  font-size: 20px;
}

.stat span {
  font-size: 12px;
  color: #a1a1aa;
}`,
    starterJs: "",
    validate: (html, css) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const statsCount = doc.querySelectorAll(".stats .stat").length;
      const usesFlex = /display\s*:\s*flex/.test(css);
      if (statsCount >= 3 && usesFlex) {
        return { ok: true, message: "Passed. Flexbox layout verified." };
      }
      return {
        ok: false,
        message: "Keep 3 .stat items inside .stats and use display: flex in CSS.",
      };
    },
  },
  {
    id: "web-quest-4",
    track: "web",
    number: 4,
    title: "JavaScript Events & DOM",
    subtitle: "Wire up a click listener",
    xp: 125,
    description:
      "Make your interface respond to user actions. Open script.js and use addEventListener to update the status message when the button is clicked.",
    goals: [
      "Keep #action-btn and #status in index.html",
      "Use addEventListener(\"click\", ...) in script.js",
      "Update #status textContent when clicked",
    ],
    starterHtml: `<div class="card">
  <h1>Interactive Status</h1>
  <p id="status">Waiting for your click...</p>
  <button id="action-btn">Activate System</button>
</div>`,
    starterCss: `body {
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  background: #09090b;
  color: #fafafa;
}

.card {
  width: 340px;
  background: #111113;
  border: 1px solid #27272a;
  padding: 28px;
  border-radius: 12px;
}

h1 {
  font-size: 18px;
  margin: 0 0 8px 0;
}

p {
  font-size: 13px;
  color: #a1a1aa;
  margin: 0 0 20px 0;
}

button {
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #fafafa;
  color: #09090b;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}`,
    starterJs: `const btn = document.getElementById("action-btn");
const status = document.getElementById("status");

btn.addEventListener("click", () => {
  status.textContent = "System online and ready.";
  status.style.color = "#10b981";
});`,
    validate: (html, _css, js) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const hasBtn = !!doc.querySelector("#action-btn");
      const hasStatus = !!doc.querySelector("#status");
      const hasListener = /addEventListener\s*\(\s*['"]click['"]/.test(js);
      const updatesText = /textContent/.test(js);
      if (hasBtn && hasStatus && hasListener && updatesText) {
        return { ok: true, message: "Passed. DOM click listener verified." };
      }
      return {
        ok: false,
        message:
          "Ensure #action-btn and #status exist in HTML, and script.js uses addEventListener('click', ...) and updates textContent.",
      };
    },
  },
  {
    id: "web-quest-5",
    track: "web",
    number: 5,
    title: "State & Counter Logic",
    subtitle: "Build a live click counter",
    xp: 150,
    description:
      "Track changing data with JavaScript variables. Increment count each time the user clicks the button and render the new value to the DOM.",
    goals: [
      "Keep #count and #inc-btn in index.html",
      "Declare a mutable variable (let count) in script.js",
      "Attach a click listener that updates #count",
    ],
    starterHtml: `<div class="card">
  <span class="label">Live Counter</span>
  <div id="count">0</div>
  <button id="inc-btn">Increment +1</button>
</div>`,
    starterCss: `body {
  font-family: Inter, system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  background: #09090b;
  color: #fafafa;
}

.card {
  width: 300px;
  background: #111113;
  border: 1px solid #27272a;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
}

.label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #71717a;
}

#count {
  font-size: 48px;
  font-weight: 700;
  margin: 12px 0 24px 0;
  letter-spacing: -0.04em;
}

button {
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background: #fafafa;
  color: #09090b;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}`,
    starterJs: `let count = 0;
const countEl = document.getElementById("count");
const incBtn = document.getElementById("inc-btn");

incBtn.addEventListener("click", () => {
  count += 1;
  countEl.textContent = String(count);
});`,
    validate: (html, _css, js) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const hasCount = !!doc.querySelector("#count");
      const hasBtn = !!doc.querySelector("#inc-btn");
      const hasState = /let\s+\w+/.test(js);
      const hasListener = /addEventListener\s*\(\s*['"]click['"]/.test(js);
      if (hasCount && hasBtn && hasState && hasListener) {
        return { ok: true, message: "Passed. Interactive counter state verified." };
      }
      return {
        ok: false,
        message:
          "Ensure #count and #inc-btn exist in HTML, and script.js uses let and a click event listener.",
      };
    },
  },
];
