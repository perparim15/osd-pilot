"use client";

import { useState, useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import lesenData from "@/data/osd-b1-lesen-test.json";
import { Check, X, AlertCircle, ChevronDown } from "lucide-react";

type Part = "part_1" | "part_2" | "part_3" | "part_4" | "part_5";

const PART_LABELS: Record<Part, { de: string; al: string }> = {
  part_1: { de: "Teil 1", al: "Pjesa 1" },
  part_2: { de: "Teil 2", al: "Pjesa 2" },
  part_3: { de: "Teil 3", al: "Pjesa 3" },
  part_4: { de: "Teil 4", al: "Pjesa 4" },
  part_5: { de: "Teil 5", al: "Pjesa 5" },
};

const ALL_PARTS: Part[] = ["part_1", "part_2", "part_3", "part_4", "part_5"];

// Part 3 answer options
const PART3_OPTIONS = [
  { value: "a", label: "A" },
  { value: "b", label: "B" },
  { value: "c", label: "C" },
  { value: "d", label: "D" },
  { value: "e", label: "E" },
  { value: "f", label: "F" },
  { value: "g", label: "G" },
  { value: "h", label: "H" },
  { value: "0", label: "✗ (kein)" },
];

export default function LesenTest() {
  const [activePart, setActivePart] = useState<Part>("part_1");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<Record<Part, boolean>>({
    part_1: false,
    part_2: false,
    part_3: false,
    part_4: false,
    part_5: false,
  });
  const updateModuleHealth = useAppStore((s) => s.updateModuleHealth);

  const content = lesenData.content;

  const handleSelectAnswer = (questionId: string | number, answer: string) => {
    if (isSubmitted[activePart]) return;
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  // Get completion state for any part
  const getPartCompletion = (part: Part) => {
    if (part === "part_3") {
      const situations = Object.keys(content.part_3.situations);
      const answered = situations.filter((id) => answers[id] !== undefined).length;
      return { isComplete: situations.length === answered, total: situations.length, answered };
    }

    const questions =
      part === "part_1" ? content.part_1.questions :
      part === "part_2" ? content.part_2.questions :
      part === "part_4" ? content.part_4.questions :
      content.part_5.questions;

    const total = questions.length;
    const answered = questions.filter((q) => answers[q.id] !== undefined).length;
    return { isComplete: total === answered, total, answered };
  };

  // Calculate score for a part
  const getPartScore = (part: Part): number => {
    if (part === "part_3") {
      const situations = content.part_3.situations as Record<string, { text: string; answer: string; correct: boolean }>;
      const ids = Object.keys(situations);
      let correct = 0;
      ids.forEach((id) => {
        if (answers[id] === situations[id].answer) correct++;
      });
      return ids.length > 0 ? correct / ids.length : 0;
    }

    const questions =
      part === "part_1" ? content.part_1.questions :
      part === "part_2" ? content.part_2.questions :
      part === "part_4" ? content.part_4.questions :
      content.part_5.questions;

    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) correct++;
    });
    return questions.length > 0 ? correct / questions.length : 0;
  };

  const handleCheckResults = () => {
    setIsSubmitted((prev) => ({ ...prev, [activePart]: true }));

    // Recalculate total health across all submitted parts
    const newSubmitted = { ...isSubmitted, [activePart]: true };
    let totalScore = 0;
    let submittedCount = 0;

    ALL_PARTS.forEach((part) => {
      if (newSubmitted[part]) {
        totalScore += getPartScore(part);
        submittedCount++;
      }
    });

    // Scale to 100%: each submitted part contributes equally (max 20% each for 5 parts)
    const healthValue = Math.round((totalScore / ALL_PARTS.length) * 100);
    updateModuleHealth("lesen", healthValue);
  };

  const currentCompletion = getPartCompletion(activePart);

  // Count how many parts are submitted
  const submittedCount = ALL_PARTS.filter((p) => isSubmitted[p]).length;

  return (
    <div className="space-y-6">
      {/* Part Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {ALL_PARTS.map((part) => (
          <button
            key={part}
            onClick={() => setActivePart(part)}
            className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider whitespace-nowrap transition-colors border flex items-center gap-2
              ${
                activePart === part
                  ? "bg-osd-accent/20 text-osd-accent border-osd-accent/30"
                  : isSubmitted[part]
                  ? "bg-osd-green/10 text-osd-green border-osd-green/20"
                  : "bg-osd-surface border-osd-border text-osd-text-dim hover:bg-osd-surface-2"
              }
            `}
          >
            {PART_LABELS[part].de}
            {isSubmitted[part] && <Check className="w-3 h-3" />}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="glass rounded-lg p-3 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-osd-text-dim">
          Progresi i Testit — Test Progress
        </span>
        <div className="flex items-center gap-2">
          <div className="w-32 h-1.5 bg-osd-surface-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-osd-accent rounded-full transition-all duration-500"
              style={{ width: `${(submittedCount / ALL_PARTS.length) * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-osd-accent font-bold">
            {submittedCount}/{ALL_PARTS.length}
          </span>
        </div>
      </div>

      {/* ======== Part 1: Richtig/Falsch ======== */}
      {activePart === "part_1" && (
        <div className="glass p-6 rounded-xl animate-float-in">
          <div className="mb-6 pb-6 border-b border-osd-border">
            <h3 className="text-sm font-bold text-osd-text mb-2">Teil 1 — Richtig oder Falsch</h3>
            <p className="text-xs text-osd-text-dim mb-4">Arbeitszeit: {content.part_1.arbeitszeit_minutes} Minuten</p>
            <div className="bg-osd-surface-2 p-4 rounded-lg">
              <p className="text-sm text-osd-text leading-relaxed">{content.part_1.text}</p>
            </div>
            <p className="text-xs text-osd-accent mt-4 bg-osd-accent/10 inline-block px-3 py-1 rounded">
              Zgjidhni përgjigjen: Richtig ose Falsch
            </p>
          </div>

          <div className="space-y-4">
            {content.part_1.questions.map((q) => {
              const selected = answers[q.id];
              const submitted = isSubmitted.part_1;
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="bg-osd-surface-2 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-osd-text">{q.id}. {q.statement}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    {["Richtig", "Falsch"].map((opt) => {
                      const isOptSelected = selected === opt;
                      const isOptCorrect = q.answer === opt;

                      let btnClass = "bg-osd-surface border-osd-border text-osd-text-dim hover:border-osd-accent/50";
                      if (submitted) {
                        if (isOptSelected && isCorrect) btnClass = "bg-osd-green/20 border-osd-green text-osd-green";
                        else if (isOptSelected && !isCorrect) btnClass = "bg-osd-warn/20 border-osd-warn text-osd-warn";
                        else if (!isOptSelected && isOptCorrect) btnClass = "bg-osd-green/10 border-osd-green/50 text-osd-green/80 border-dashed";
                        else btnClass = "bg-osd-surface border-osd-border opacity-50";
                      } else if (isOptSelected) {
                        btnClass = "bg-osd-accent/20 border-osd-accent text-osd-accent";
                      }

                      return (
                        <button
                          key={opt}
                          onClick={() => handleSelectAnswer(q.id, opt)}
                          disabled={submitted}
                          className={`px-4 py-2 rounded border text-xs transition-colors ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======== Part 2: MCQ ======== */}
      {activePart === "part_2" && (
        <div className="glass p-6 rounded-xl animate-float-in">
          <div className="mb-6 pb-6 border-b border-osd-border">
            <h3 className="text-sm font-bold text-osd-text mb-2">Teil 2 — Multiple Choice</h3>
            <p className="text-xs text-osd-text-dim mb-4">Arbeitszeit: {content.part_2.arbeitszeit_minutes} Minuten</p>
            <h4 className="font-bold text-osd-accent mb-2">{content.part_2.article_title}</h4>
            <p className="text-xs text-osd-accent mt-4 bg-osd-accent/10 inline-block px-3 py-1 rounded">
              Zgjidhni përgjigjen e saktë (a, b ose c)
            </p>
          </div>

          <div className="space-y-6">
            {content.part_2.questions.map((q) => {
              const selected = answers[q.id];
              const submitted = isSubmitted.part_2;
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="bg-osd-surface-2 p-4 rounded-lg">
                  <p className="text-sm font-bold text-osd-text mb-3">{q.id}. {q.text}</p>
                  <div className="flex flex-col gap-2">
                    {Object.entries(q.options).map(([key, text]) => {
                      const isOptSelected = selected === key;
                      const isOptCorrect = q.answer === key;

                      let btnClass = "bg-osd-surface border-osd-border text-osd-text-dim hover:border-osd-accent/50";
                      if (submitted) {
                        if (isOptSelected && isCorrect) btnClass = "bg-osd-green/20 border-osd-green text-osd-green";
                        else if (isOptSelected && !isCorrect) btnClass = "bg-osd-warn/20 border-osd-warn text-osd-warn";
                        else if (!isOptSelected && isOptCorrect) btnClass = "bg-osd-green/10 border-osd-green/50 text-osd-green/80 border-dashed";
                        else btnClass = "bg-osd-surface border-osd-border opacity-50";
                      } else if (isOptSelected) {
                        btnClass = "bg-osd-accent/20 border-osd-accent text-osd-accent";
                      }

                      return (
                        <button
                          key={key}
                          onClick={() => handleSelectAnswer(q.id, key)}
                          disabled={submitted}
                          className={`w-full text-left px-4 py-3 rounded border text-sm transition-colors flex items-center justify-between ${btnClass}`}
                        >
                          <span><span className="font-bold mr-2 uppercase">{key})</span> {text}</span>
                          {submitted && isOptSelected && isCorrect && <Check className="w-4 h-4 text-osd-green" />}
                          {submitted && isOptSelected && !isCorrect && <X className="w-4 h-4 text-osd-warn" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======== Part 3: Situation Matching (Dropdown) ======== */}
      {activePart === "part_3" && (
        <div className="glass p-6 rounded-xl animate-float-in">
          <div className="mb-6 pb-6 border-b border-osd-border">
            <h3 className="text-sm font-bold text-osd-text mb-2">Teil 3 — Zuordnung</h3>
            <p className="text-xs text-osd-text-dim mb-4">Arbeitszeit: {content.part_3.arbeitszeit_minutes} Minuten</p>
            <p className="text-xs text-osd-accent bg-osd-accent/10 inline-block px-3 py-1 rounded">
              Zgjidhni opsionin e duhur (a–h) ose &quot;kein&quot; (✗) nëse nuk ka përputhje
            </p>
          </div>

          <div className="space-y-4">
            {Object.entries(content.part_3.situations).map(([id, situation]) => {
              const sit = situation as { text: string; answer: string; correct: boolean };
              const selected = answers[id];
              const submitted = isSubmitted.part_3;
              const isCorrect = selected === sit.answer;

              return (
                <div key={id} className="bg-osd-surface-2 p-4 rounded-lg">
                  <p className="text-sm text-osd-text mb-3">
                    <span className="text-osd-accent font-bold mr-2">{id}.</span>
                    {sit.text}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <select
                        value={selected || ""}
                        onChange={(e) => handleSelectAnswer(id, e.target.value)}
                        disabled={submitted}
                        className={`appearance-none bg-osd-surface border rounded-lg px-4 py-2 pr-8 text-sm transition-colors focus:outline-none cursor-pointer
                          ${submitted && selected
                            ? isCorrect
                              ? "border-osd-green text-osd-green bg-osd-green/10"
                              : "border-osd-warn text-osd-warn bg-osd-warn/10"
                            : selected
                            ? "border-osd-accent text-osd-accent bg-osd-accent/10"
                            : "border-osd-border text-osd-text-dim"
                          }`}
                      >
                        <option value="">— Wählen —</option>
                        {PART3_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-osd-text-muted" />
                    </div>

                    {submitted && selected && (
                      <div className="flex items-center gap-1">
                        {isCorrect ? (
                          <Check className="w-4 h-4 text-osd-green" />
                        ) : (
                          <>
                            <X className="w-4 h-4 text-osd-warn" />
                            <span className="text-xs text-osd-green">→ {sit.answer.toUpperCase()}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======== Part 4: Ja/Nein (Opinion) ======== */}
      {activePart === "part_4" && (
        <div className="glass p-6 rounded-xl animate-float-in">
          <div className="mb-6 pb-6 border-b border-osd-border">
            <h3 className="text-sm font-bold text-osd-text mb-2">Teil 4 — Leserbriefe</h3>
            <p className="text-xs text-osd-text-dim mb-4">Arbeitszeit: {content.part_4.arbeitszeit_minutes} Minuten</p>
            <h4 className="font-bold text-osd-accent mb-2">{content.part_4.text_meta}</h4>
            <p className="text-xs text-osd-accent mt-4 bg-osd-accent/10 inline-block px-3 py-1 rounded">
              Zgjidhni: Ja ose Nein
            </p>
          </div>

          <div className="space-y-4">
            {content.part_4.questions.map((q) => {
              const selected = answers[q.id];
              const submitted = isSubmitted.part_4;
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="bg-osd-surface-2 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-osd-text">
                      <span className="text-osd-accent font-bold mr-2">{q.id}.</span>
                      <span className="text-osd-amber">{q.author}</span>
                    </p>
                    <p className="text-xs text-osd-text-dim mt-1">{q.statement}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {["Ja", "Nein"].map((opt) => {
                      const isOptSelected = selected === opt;
                      const isOptCorrect = q.answer === opt;

                      let btnClass = "bg-osd-surface border-osd-border text-osd-text-dim hover:border-osd-accent/50";
                      if (submitted) {
                        if (isOptSelected && isCorrect) btnClass = "bg-osd-green/20 border-osd-green text-osd-green";
                        else if (isOptSelected && !isCorrect) btnClass = "bg-osd-warn/20 border-osd-warn text-osd-warn";
                        else if (!isOptSelected && isOptCorrect) btnClass = "bg-osd-green/10 border-osd-green/50 text-osd-green/80 border-dashed";
                        else btnClass = "bg-osd-surface border-osd-border opacity-50";
                      } else if (isOptSelected) {
                        btnClass = "bg-osd-accent/20 border-osd-accent text-osd-accent";
                      }

                      return (
                        <button
                          key={opt}
                          onClick={() => handleSelectAnswer(q.id, opt)}
                          disabled={submitted}
                          className={`px-4 py-2 rounded border text-xs transition-colors ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======== Part 5: MCQ ======== */}
      {activePart === "part_5" && (
        <div className="glass p-6 rounded-xl animate-float-in">
          <div className="mb-6 pb-6 border-b border-osd-border">
            <h3 className="text-sm font-bold text-osd-text mb-2">Teil 5 — Multiple Choice</h3>
            <p className="text-xs text-osd-text-dim mb-4">Arbeitszeit: {content.part_5.arbeitszeit_minutes} Minuten</p>
            <h4 className="font-bold text-osd-accent mb-2">{content.part_5.text_title}</h4>
            <p className="text-xs text-osd-accent mt-4 bg-osd-accent/10 inline-block px-3 py-1 rounded">
              Zgjidhni përgjigjen e saktë (a, b ose c)
            </p>
          </div>

          <div className="space-y-6">
            {content.part_5.questions.map((q) => {
              const selected = answers[q.id];
              const submitted = isSubmitted.part_5;
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="bg-osd-surface-2 p-4 rounded-lg">
                  <p className="text-sm font-bold text-osd-text mb-3">{q.id}. {q.text}</p>
                  <div className="flex flex-col gap-2">
                    {Object.entries(q.options).map(([key, text]) => {
                      const isOptSelected = selected === key;
                      const isOptCorrect = q.answer === key;

                      let btnClass = "bg-osd-surface border-osd-border text-osd-text-dim hover:border-osd-accent/50";
                      if (submitted) {
                        if (isOptSelected && isCorrect) btnClass = "bg-osd-green/20 border-osd-green text-osd-green";
                        else if (isOptSelected && !isCorrect) btnClass = "bg-osd-warn/20 border-osd-warn text-osd-warn";
                        else if (!isOptSelected && isOptCorrect) btnClass = "bg-osd-green/10 border-osd-green/50 text-osd-green/80 border-dashed";
                        else btnClass = "bg-osd-surface border-osd-border opacity-50";
                      } else if (isOptSelected) {
                        btnClass = "bg-osd-accent/20 border-osd-accent text-osd-accent";
                      }

                      return (
                        <button
                          key={key}
                          onClick={() => handleSelectAnswer(q.id, key)}
                          disabled={submitted}
                          className={`w-full text-left px-4 py-3 rounded border text-sm transition-colors flex items-center justify-between ${btnClass}`}
                        >
                          <span><span className="font-bold mr-2 uppercase">{key})</span> {text}</span>
                          {submitted && isOptSelected && isCorrect && <Check className="w-4 h-4 text-osd-green" />}
                          {submitted && isOptSelected && !isCorrect && <X className="w-4 h-4 text-osd-warn" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======== Action Footer ======== */}
      {!isSubmitted[activePart] && currentCompletion.isComplete && (
        <div className="flex justify-center mt-6 animate-float-in">
          <button
            onClick={handleCheckResults}
            className="flex items-center gap-2 bg-osd-accent text-osd-bg px-8 py-3 rounded-lg text-sm font-bold shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:bg-white transition-colors"
          >
            <Check className="w-5 h-5" />
            Kontrollo Rezultatet
          </button>
        </div>
      )}

      {!isSubmitted[activePart] && !currentCompletion.isComplete && (
        <div className="flex items-center justify-center gap-2 mt-6 text-osd-text-dim">
          <AlertCircle className="w-4 h-4" />
          <span className="text-xs">
            Ju lutem përgjigjuni të gjitha pyetjeve ({currentCompletion.answered}/{currentCompletion.total})
          </span>
        </div>
      )}

      {/* Score summary after submission */}
      {isSubmitted[activePart] && (
        <div className="glass rounded-xl p-4 text-center animate-float-in">
          <p className="text-xs text-osd-text-dim uppercase tracking-widest mb-1">
            Rezultati i {PART_LABELS[activePart].de}
          </p>
          <p className="text-2xl font-bold text-osd-accent text-glow-accent">
            {Math.round(getPartScore(activePart) * 100)}%
          </p>
          <p className="text-[10px] text-osd-text-muted mt-1">
            Vazhdoni me pjesën tjetër — Continue to the next part
          </p>
        </div>
      )}
    </div>
  );
}
