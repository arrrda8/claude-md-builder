"use client";

import { useState } from "react";

interface Step {
  id: string;
  question: string;
  type: "text" | "select" | "multi";
  placeholder?: string;
  options?: string[];
  section: string;
}

const steps: Step[] = [
  {
    id: "name",
    question: "Wie heißt du?",
    type: "text",
    placeholder: "z.B. Max Mustermann",
    section: "about",
  },
  {
    id: "role",
    question: "Was beschreibt deine Rolle am besten?",
    type: "select",
    options: [
      "Solo Developer / Freelancer",
      "Frontend Developer",
      "Backend Developer",
      "Fullstack Developer",
      "Designer der coden will",
      "Startup Founder (technisch)",
      "Startup Founder (nicht-technisch)",
      "Student / Lernender",
      "Marketing / Growth (mit Tech-Interesse)",
    ],
    section: "about",
  },
  {
    id: "location",
    question: "Wo bist du basiert?",
    type: "text",
    placeholder: "z.B. Berlin, Deutschland",
    section: "about",
  },
  {
    id: "language",
    question: "In welcher Sprache soll Claude mit dir kommunizieren?",
    type: "select",
    options: ["Deutsch", "Englisch", "Deutsch (Code auf Englisch)"],
    section: "communication",
  },
  {
    id: "frontend",
    question: "Welche Frontend-Technologien nutzt du?",
    type: "multi",
    options: [
      "Next.js",
      "React",
      "Vue.js",
      "Svelte",
      "Astro",
      "HTML/CSS/JS (plain)",
      "Angular",
      "Noch keine — bin Anfänger",
    ],
    section: "stack",
  },
  {
    id: "styling",
    question: "Wie stylst du deine Projekte?",
    type: "multi",
    options: [
      "Tailwind CSS",
      "shadcn/ui",
      "CSS Modules",
      "Styled Components",
      "SCSS/Sass",
      "Bootstrap",
      "Normales CSS",
      "Weiß ich noch nicht",
    ],
    section: "stack",
  },
  {
    id: "backend",
    question: "Welche Backend-Technologien nutzt du?",
    type: "multi",
    options: [
      "Node.js",
      "Python",
      "Supabase",
      "Firebase",
      "PostgreSQL",
      "MongoDB",
      "Noch kein Backend",
    ],
    section: "stack",
  },
  {
    id: "hosting",
    question: "Wo hostest du deine Projekte?",
    type: "multi",
    options: [
      "Vercel",
      "Netlify",
      "Hetzner",
      "AWS",
      "DigitalOcean",
      "Railway",
      "Dokploy (self-hosted)",
      "Noch nirgends",
    ],
    section: "stack",
  },
  {
    id: "tools",
    question: "Welche Tools nutzt du regelmäßig?",
    type: "multi",
    options: [
      "GitHub",
      "GitLab",
      "VS Code",
      "Cursor",
      "Figma",
      "Notion",
      "Airtable",
      "n8n",
      "Make.com",
    ],
    section: "stack",
  },
  {
    id: "packageManager",
    question: "Welchen Package Manager bevorzugst du?",
    type: "select",
    options: ["npm", "pnpm", "yarn", "bun", "Weiß nicht / egal"],
    section: "conventions",
  },
  {
    id: "codeLanguage",
    question: "Bevorzugte Programmiersprache?",
    type: "select",
    options: [
      "TypeScript",
      "JavaScript",
      "Python",
      "Noch keine Präferenz",
    ],
    section: "conventions",
  },
  {
    id: "style",
    question: "Wie soll Claude mit dir kommunizieren?",
    type: "select",
    options: [
      "Direkt & effizient — wenig Erklärung, schnelle Ergebnisse",
      "Ausführlich — erkläre Entscheidungen und Alternativen",
      "Lernmodus — erkläre alles so dass ich es verstehe",
    ],
    section: "communication",
  },
];

type Answers = Record<string, string | string[]>;

function generateClaudeMd(answers: Answers): string {
  const langMap: Record<string, string> = {
    Deutsch: "Antworte auf Deutsch\n- Code und Kommentare auf Deutsch",
    Englisch: "Respond in English\n- Code and comments in English",
    "Deutsch (Code auf Englisch)":
      "Antworte auf Deutsch\n- Code, Kommentare und Git Commits auf Englisch",
  };

  const styleMap: Record<string, string> = {
    "Direkt & effizient — wenig Erklärung, schnelle Ergebnisse":
      "Sei direkt und effizient, nicht zu ausführlich\n- Bevorzuge praktische Lösungen über theoretische Erklärungen\n- Bei Alternativen: max. 2-3 mit klarer Empfehlung",
    "Ausführlich — erkläre Entscheidungen und Alternativen":
      "Erkläre deine Entscheidungen und warum du etwas so machst\n- Zeige Alternativen wenn es sinnvoll ist\n- Sei gründlich aber nicht langatmig",
    "Lernmodus — erkläre alles so dass ich es verstehe":
      "Erkläre alles ausführlich so dass ich es als Anfänger verstehe\n- Nutze Analogien und einfache Sprache\n- Zeige warum etwas so gemacht wird, nicht nur wie",
  };

  const pkgMap: Record<string, string> = {
    npm: "npm als Package Manager",
    pnpm: "pnpm als Package Manager",
    yarn: "yarn als Package Manager",
    bun: "Bun als Package Manager und Runtime",
    "Weiß nicht / egal": "npm als Package Manager (Standard)",
  };

  const langMap2: Record<string, string> = {
    TypeScript: "TypeScript bevorzugt, JavaScript nur wenn nötig",
    JavaScript: "JavaScript bevorzugt",
    Python: "Python bevorzugt",
    "Noch keine Präferenz": "Sprache je nach Projekt wählen",
  };

  let md = `# User Context\n\n`;
  md += `## Über mich\n`;
  md += `- Name: ${(answers.name as string) || "[Dein Name]"}\n`;
  md += `- Rolle: ${(answers.role as string) || "Developer"}\n`;
  if (answers.location) md += `- Standort: ${answers.location}\n`;

  md += `\n## Tech-Stack\n`;

  const frontend = answers.frontend as string[] | undefined;
  if (frontend?.length && !frontend.includes("Noch keine — bin Anfänger")) {
    md += `\n### Frontend\n`;
    frontend.forEach((t) => (md += `- ${t}\n`));
  }

  const styling = answers.styling as string[] | undefined;
  if (styling?.length && !styling.includes("Weiß ich noch nicht")) {
    md += `\n### Styling\n`;
    styling.forEach((t) => (md += `- ${t}\n`));
  }

  const backend = answers.backend as string[] | undefined;
  if (backend?.length && !backend.includes("Noch kein Backend")) {
    md += `\n### Backend & Datenbanken\n`;
    backend.forEach((t) => (md += `- ${t}\n`));
  }

  const hosting = answers.hosting as string[] | undefined;
  if (hosting?.length && !hosting.includes("Noch nirgends")) {
    md += `\n### Hosting & Deployment\n`;
    hosting.forEach((t) => (md += `- ${t}\n`));
  }

  const tools = answers.tools as string[] | undefined;
  if (tools?.length) {
    md += `\n### Tools\n`;
    tools.forEach((t) => (md += `- ${t}\n`));
  }

  md += `\n## Konventionen\n`;
  if (answers.codeLanguage)
    md += `- ${langMap2[answers.codeLanguage as string]}\n`;
  if (answers.packageManager)
    md += `- ${pkgMap[answers.packageManager as string]}\n`;
  md += `- ESM imports (import/export) bevorzugt\n`;
  md += `- .env Dateien NIE committen\n`;
  md += `- Git Commits auf Englisch, Conventional Commits (feat:, fix:, chore:)\n`;

  md += `\n## Kommunikationsstil\n`;
  if (answers.language) md += `- ${langMap[answers.language as string]}\n`;
  if (answers.style) md += `- ${styleMap[answers.style as string]}\n`;
  md += `- Bei Unsicherheit: frage nach statt zu raten\n`;

  return md;
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);

  const step = steps[currentStep];
  const progress = (currentStep / steps.length) * 100;

  const handleText = (value: string) => {
    setAnswers({ ...answers, [step.id]: value });
  };

  const handleSelect = (value: string) => {
    setAnswers({ ...answers, [step.id]: value });
  };

  const handleMulti = (value: string) => {
    const current = (answers[step.id] as string[]) || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setAnswers({ ...answers, [step.id]: updated });
  };

  const canProceed = () => {
    const val = answers[step.id];
    if (step.type === "text") return val && (val as string).trim().length > 0;
    if (step.type === "select") return !!val;
    if (step.type === "multi") return val && (val as string[]).length > 0;
    return false;
  };

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setDone(true);
    }
  };

  const back = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateClaudeMd(answers));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const restart = () => {
    setCurrentStep(0);
    setAnswers({});
    setDone(false);
    setCopied(false);
  };

  if (done) {
    const md = generateClaudeMd(answers);
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)",
          color: "#e0e0e0",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          padding: "40px 20px",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>🎉</div>
            <h1
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#fff",
                margin: 0,
              }}
            >
              Deine CLAUDE.md ist fertig!
            </h1>
            <p style={{ color: "#888", marginTop: 8, fontSize: 15 }}>
              Kopiere den Inhalt und speichere ihn unter{" "}
              <code
                style={{
                  background: "#2a2a3e",
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 13,
                }}
              >
                ~/.claude/CLAUDE.md
              </code>
            </p>
          </div>

          <div
            style={{
              background: "#1e1e2e",
              border: "1px solid #333",
              borderRadius: 12,
              padding: 24,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
                paddingBottom: 12,
                borderBottom: "1px solid #333",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  color: "#888",
                  fontFamily: "monospace",
                }}
              >
                CLAUDE.md
              </span>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={handleCopy}
                  style={{
                    background: copied ? "#22c55e" : "#d97706",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 20px",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {copied ? "✓ Kopiert!" : "📋 Kopieren"}
                </button>
              </div>
            </div>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                fontSize: 13,
                lineHeight: 1.6,
                color: "#c8c8d8",
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                margin: 0,
                maxHeight: 400,
                overflow: "auto",
              }}
            >
              {md}
            </pre>
          </div>

          <div
            style={{
              background: "#1e1e2e",
              border: "1px solid #333",
              borderRadius: 12,
              padding: 20,
              marginBottom: 20,
            }}
          >
            <p
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#d97706",
                margin: "0 0 12px 0",
              }}
            >
              📂 So speicherst du die Datei:
            </p>
            <div
              style={{
                background: "#0f0f1a",
                borderRadius: 8,
                padding: 16,
                fontFamily: "monospace",
                fontSize: 13,
                color: "#a0a0b8",
                lineHeight: 1.8,
              }}
            >
              <div>
                <span style={{ color: "#666" }}>
                  # Terminal öffnen und Datei erstellen:
                </span>
              </div>
              <div style={{ color: "#e0e0e0" }}>nano ~/.claude/CLAUDE.md</div>
              <div style={{ color: "#666", marginTop: 8 }}>
                # Inhalt einfügen, speichern (Ctrl+O, Enter, Ctrl+X)
              </div>
              <div style={{ color: "#666", marginTop: 12 }}>
                # Oder falls du den Inhalt schon kopiert hast:
              </div>
              <div style={{ color: "#e0e0e0" }}>
                pbpaste &gt; ~/.claude/CLAUDE.md
              </div>
            </div>
          </div>

          <button
            onClick={restart}
            style={{
              background: "transparent",
              color: "#888",
              border: "1px solid #333",
              borderRadius: 8,
              padding: "10px 20px",
              fontSize: 14,
              cursor: "pointer",
              width: "100%",
            }}
          >
            ↺ Neu starten
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)",
        color: "#e0e0e0",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#fff",
              margin: "0 0 6px 0",
            }}
          >
            CLAUDE.md Builder
          </h1>
          <p style={{ color: "#888", fontSize: 14, margin: 0 }}>
            Erstelle dein persönliches Claude Code Profil
          </p>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 36 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "#666",
              marginBottom: 6,
            }}
          >
            <span>
              Frage {currentStep + 1} von {steps.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div
            style={{
              height: 4,
              background: "#2a2a3e",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #d97706, #f59e0b)",
                borderRadius: 4,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div
          style={{
            background: "#1e1e2e",
            border: "1px solid #333",
            borderRadius: 16,
            padding: 32,
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: "#fff",
              margin: "0 0 24px 0",
              lineHeight: 1.4,
            }}
          >
            {step.question}
          </h2>

          {step.type === "text" && (
            <input
              type="text"
              value={(answers[step.id] as string) || ""}
              onChange={(e) => handleText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && canProceed() && next()}
              placeholder={step.placeholder}
              autoFocus
              style={{
                width: "100%",
                padding: "14px 16px",
                fontSize: 16,
                background: "#0f0f1a",
                border: "1px solid #333",
                borderRadius: 10,
                color: "#fff",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          )}

          {step.type === "select" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {step.options?.map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    handleSelect(opt);
                    setTimeout(next, 200);
                  }}
                  style={{
                    padding: "12px 16px",
                    fontSize: 15,
                    background:
                      answers[step.id] === opt ? "#d97706" : "#0f0f1a",
                    color: answers[step.id] === opt ? "#fff" : "#c8c8d8",
                    border:
                      answers[step.id] === opt
                        ? "1px solid #d97706"
                        : "1px solid #333",
                    borderRadius: 10,
                    cursor: "pointer",
                    textAlign: "left" as const,
                    transition: "all 0.15s",
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {step.type === "multi" && (
            <>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {step.options?.map((opt) => {
                  const selected = (
                    (answers[step.id] as string[]) || []
                  ).includes(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => handleMulti(opt)}
                      style={{
                        padding: "10px 16px",
                        fontSize: 14,
                        background: selected ? "#d97706" : "#0f0f1a",
                        color: selected ? "#fff" : "#c8c8d8",
                        border: selected
                          ? "1px solid #d97706"
                          : "1px solid #333",
                        borderRadius: 20,
                        cursor: "pointer",
                        transition: "all 0.15s",
                      }}
                    >
                      {selected ? "✓ " : ""}
                      {opt}
                    </button>
                  );
                })}
              </div>
              <p
                style={{
                  fontSize: 12,
                  color: "#666",
                  marginTop: 12,
                  marginBottom: 0,
                }}
              >
                Mehrfachauswahl möglich
              </p>
            </>
          )}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 12 }}>
          {currentStep > 0 && (
            <button
              onClick={back}
              style={{
                flex: 1,
                padding: "14px",
                fontSize: 15,
                fontWeight: 600,
                background: "transparent",
                color: "#888",
                border: "1px solid #333",
                borderRadius: 10,
                cursor: "pointer",
              }}
            >
              ← Zurück
            </button>
          )}
          {(step.type === "text" || step.type === "multi") && (
            <button
              onClick={next}
              disabled={!canProceed()}
              style={{
                flex: 2,
                padding: "14px",
                fontSize: 15,
                fontWeight: 600,
                background: canProceed()
                  ? "linear-gradient(135deg, #d97706, #f59e0b)"
                  : "#2a2a3e",
                color: canProceed() ? "#fff" : "#555",
                border: "none",
                borderRadius: 10,
                cursor: canProceed() ? "pointer" : "not-allowed",
                transition: "all 0.2s",
              }}
            >
              {currentStep === steps.length - 1
                ? "CLAUDE.md generieren ✨"
                : "Weiter →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
