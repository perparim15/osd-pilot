"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle, BookOpen, Lightbulb, AlertCircle } from "lucide-react";

interface FeedbackSections {
  korrektur: string;
  erklaerung: string;
  b1vorschlag: string;
}

function parseFeedback(raw: string): FeedbackSections {
  const sections: FeedbackSections = {
    korrektur: "",
    erklaerung: "",
    b1vorschlag: "",
  };

  // Try splitting by known labels
  const korrekturMatch = raw.match(/KORREKTUR[:\s]*([\s\S]*?)(?=ERKLÄRUNG|ERKL[AÄ]RUNG|B1[- ]?VORSCHLAG|$)/i);
  const erklaerungMatch = raw.match(/ERKL[AÄ]RUNG[:\s]*([\s\S]*?)(?=B1[- ]?VORSCHLAG|$)/i);
  const b1Match = raw.match(/B1[- ]?VORSCHLAG[:\s]*([\s\S]*?)$/i);

  sections.korrektur = korrekturMatch?.[1]?.trim() || "";
  sections.erklaerung = erklaerungMatch?.[1]?.trim() || "";
  sections.b1vorschlag = b1Match?.[1]?.trim() || "";

  // Fallback: if nothing matched, put everything in korrektur
  if (!sections.korrektur && !sections.erklaerung && !sections.b1vorschlag) {
    sections.korrektur = raw.trim();
  }

  return sections;
}

export default function SchreibenModule() {
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<FeedbackSections | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!text.trim() || loading) return;

    setLoading(true);
    setFeedback(null);
    setError(null);

    try {
      const res = await fetch(
        "https://8000-01kmb3dzbm381g5nxn4b1f0sn3.cloudspaces.litng.ai/predict",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text.trim() }),
        }
      );

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();
      // The model returns a string — could be data.result, data.prediction, data.text, or the whole thing
      const rawResponse =
        typeof data === "string"
          ? data
          : data.result || data.prediction || data.text || data.output || JSON.stringify(data);

      setFeedback(parseFeedback(rawResponse));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Connection failed. Check if the AI server is online."
      );
    } finally {
      setLoading(false);
    }
  };

  const CARDS = [
    {
      key: "korrektur" as const,
      title: "KORREKTUR",
      titleAl: "Korrigjimi",
      icon: CheckCircle,
      color: "osd-green",
      bgClass: "bg-osd-green/10 border-osd-green/30",
      textClass: "text-osd-green",
    },
    {
      key: "erklaerung" as const,
      title: "ERKLÄRUNG",
      titleAl: "Shpjegimi",
      icon: BookOpen,
      color: "osd-accent",
      bgClass: "bg-osd-accent/10 border-osd-accent/30",
      textClass: "text-osd-accent",
    },
    {
      key: "b1vorschlag" as const,
      title: "B1-VORSCHLAG",
      titleAl: "Sugjerimi B1",
      icon: Lightbulb,
      color: "osd-amber",
      bgClass: "bg-osd-amber/10 border-osd-amber/30",
      textClass: "text-osd-amber",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Writing prompt area */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-4 bg-osd-accent rounded-full" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
            Zona e Shkrimit — Writing Zone
          </span>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Shkruani tekstin tuaj në gjermanisht këtu... (Write your German text here...)"
          rows={8}
          className="w-full bg-osd-surface-2 border border-osd-border rounded-lg p-4 text-sm text-osd-text placeholder-osd-text-muted focus:border-osd-accent focus:outline-none resize-none transition-colors font-[family-name:var(--font-mono)] leading-relaxed"
        />

        <div className="flex items-center justify-between mt-3">
          <span className="text-[10px] text-osd-text-muted">
            {text.length} characters · {text.trim().split(/\s+/).filter(Boolean).length} words
          </span>

          <button
            onClick={handleSubmit}
            disabled={!text.trim() || loading}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider font-bold transition-all duration-300
              ${
                loading
                  ? "bg-osd-accent/10 text-osd-accent/50 cursor-wait"
                  : text.trim()
                  ? "bg-osd-accent text-osd-bg hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:scale-[1.02]"
                  : "bg-osd-surface-2 text-osd-text-muted cursor-not-allowed"
              }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Analyze Text
              </>
            )}
          </button>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4 animate-float-in">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="glass rounded-xl p-5 animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-4 bg-osd-surface-2 rounded w-1/3 mb-3" />
              <div className="space-y-2">
                <div className="h-3 bg-osd-surface-2 rounded w-full" />
                <div className="h-3 bg-osd-surface-2 rounded w-4/5" />
                <div className="h-3 bg-osd-surface-2 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="glass rounded-xl p-5 border-osd-warn/30 animate-float-in">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-osd-warn" />
            <span className="text-xs text-osd-warn uppercase tracking-wider font-bold">
              Connection Error
            </span>
          </div>
          <p className="text-sm text-osd-text-dim">{error}</p>
          <p className="text-xs text-osd-text-muted mt-2">
            Sigurohuni që serveri AI është aktiv. — Make sure the AI server is running.
          </p>
        </div>
      )}

      {/* Feedback Cards */}
      {feedback && !loading && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-osd-accent rounded-full" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
              AI Feedback — Përgjigja e AI
            </span>
          </div>

          {CARDS.map((card, i) => {
            const content = feedback[card.key];
            if (!content) return null;

            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className={`glass rounded-xl p-5 border ${card.bgClass} animate-float-in`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Icon className={`w-4 h-4 ${card.textClass}`} />
                  <span className={`text-xs uppercase tracking-wider font-bold ${card.textClass}`}>
                    {card.title}
                  </span>
                  <span className="text-[10px] text-osd-text-muted ml-1">
                    ({card.titleAl})
                  </span>
                </div>
                <p className="text-sm text-osd-text leading-relaxed whitespace-pre-wrap">
                  {content}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* System Hint */}
      {!feedback && !loading && !error && (
        <div className="glass rounded-xl p-5 text-center animate-float-in" style={{ animationDelay: "0.2s" }}>
          <Send className="w-8 h-8 text-osd-text-muted mx-auto mb-3" />
          <p className="text-xs text-osd-text-dim">
            Shkruani një tekst në gjermanisht dhe klikoni &quot;Analyze Text&quot; për të marrë feedback.
          </p>
          <p className="text-[10px] text-osd-text-muted mt-1">
            Write a German text and click &quot;Analyze Text&quot; for AI-powered B1 feedback.
          </p>
        </div>
      )}
    </div>
  );
}
