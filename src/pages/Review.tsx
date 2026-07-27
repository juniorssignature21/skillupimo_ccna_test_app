import { useState, useMemo, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useExam } from "@/context/ExamContext";
import { questions } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, XCircle, Flag } from "lucide-react";

type FilterType = "all" | "incorrect" | "correct" | "flagged" | "unanswered";

export default function Review() {
  const [, setLocation] = useLocation();
  const { state } = useExam();
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    if (state.status !== "finished") {
      setLocation("/");
    }
  }, [state.status, setLocation]);

  const activeQuestionIds = state.practiceMode ? state.practiceQuestions : questions.map(q => q.id);

  const filteredQuestions = useMemo(() => {
    return activeQuestionIds.filter(qId => {
      const q = questions.find(qu => qu.id === qId)!;
      const ans = state.answers[qId];
      const isCorrect = ans === q.answer;
      
      if (filter === "all") return true;
      if (filter === "flagged") return state.flagged[qId];
      if (filter === "unanswered") return ans === undefined;
      if (filter === "correct") return ans !== undefined && isCorrect;
      if (filter === "incorrect") return ans !== undefined && !isCorrect;
      return true;
    });
  }, [activeQuestionIds, state.answers, state.flagged, filter]);

  if (state.status !== "finished") return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border p-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/results"><ArrowLeft className="w-5 h-5" /></Link>
            </Button>
            <h1 className="text-2xl font-bold text-white">Review Answers</h1>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {(["all", "incorrect", "correct", "flagged", "unanswered"] as FilterType[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize border transition-colors ${
                  filter === f 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No questions found for this filter.
            </div>
          ) : (
            filteredQuestions.map((qId, index) => {
              const question = questions.find(q => q.id === qId)!;
              const ans = state.answers[qId];
              const isCorrect = ans === question.answer;
              const isFlagged = state.flagged[qId];
              // Original index in the full active set (1-based)
              const originalNum = activeQuestionIds.indexOf(qId) + 1;

              return (
                <div key={qId} className="bg-card border border-card-border rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-border bg-background/30 flex flex-wrap gap-3 items-center">
                    <span className="font-mono text-lg font-bold text-white mr-2">Q{originalNum}.</span>
                    <Badge variant={isCorrect ? "success" : ans === undefined ? "outline" : "destructive"}>
                      {isCorrect ? "Correct" : ans === undefined ? "Unanswered" : "Incorrect"}
                    </Badge>
                    <Badge variant="secondary">{question.category}</Badge>
                    {isFlagged && (
                      <Badge variant="warning" className="ml-auto flex items-center">
                        <Flag className="w-3 h-3 mr-1" fill="currentColor" /> Flagged
                      </Badge>
                    )}
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <h3 className="text-xl font-medium text-white">{question.question}</h3>
                    
                    {question.cliOutput && (
                      <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 overflow-x-auto">
                        <pre className="text-sm font-mono text-gray-300 leading-normal">
                          <code>{question.cliOutput}</code>
                        </pre>
                      </div>
                    )}

                    <div className="space-y-3">
                      {question.options.map((opt, optIdx) => {
                        let rowClass = "border-border text-muted-foreground";
                        let icon = null;

                        if (optIdx === question.answer) {
                          rowClass = "bg-emerald-500/10 border-emerald-500 text-white";
                          icon = <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
                        } else if (optIdx === ans) {
                          rowClass = "bg-destructive/10 border-destructive text-white";
                          icon = <XCircle className="w-5 h-5 text-destructive shrink-0" />;
                        }

                        return (
                          <div key={optIdx} className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${rowClass}`}>
                            <div className="flex items-center gap-4">
                              <div className="w-8 h-8 rounded bg-background/50 border border-border flex items-center justify-center font-bold shrink-0">
                                {String.fromCharCode(65 + optIdx)}
                              </div>
                              <span className="text-[15px]">{opt}</span>
                            </div>
                            {icon}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 p-5 rounded-xl bg-primary/5 border border-primary/20">
                      <h4 className="font-semibold text-primary mb-2">Explanation</h4>
                      <p className="text-white/90 leading-relaxed text-sm md:text-base">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
