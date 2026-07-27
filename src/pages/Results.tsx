import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useExam } from "@/context/ExamContext";
import { questions, CATEGORIES } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertCircle, Clock, RotateCcw, Search } from "lucide-react";

export default function Results() {
  const [, setLocation] = useLocation();
  const { state, dispatch } = useExam();

  useEffect(() => {
    if (state.status !== "finished") {
      setLocation("/");
    }
  }, [state.status, setLocation]);

  if (state.status !== "finished") return null;

  const activeQuestionIds = state.practiceMode ? state.practiceQuestions : questions.map(q => q.id);
  const totalQuestions = activeQuestionIds.length;
  
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let flaggedCount = 0;

  const categoryStats: Record<string, { total: number, correct: number }> = {};
  CATEGORIES.forEach(c => categoryStats[c] = { total: 0, correct: 0 });

  activeQuestionIds.forEach(qId => {
    const q = questions.find(qu => qu.id === qId)!;
    const ans = state.answers[qId];
    
    if (categoryStats[q.category]) {
      categoryStats[q.category].total += 1;
    }

    if (state.flagged[qId]) flaggedCount++;

    if (ans === undefined) {
      unansweredCount++;
    } else if (ans === q.answer) {
      correctCount++;
      if (categoryStats[q.category]) {
        categoryStats[q.category].correct += 1;
      }
    } else {
      incorrectCount++;
    }
  });

  const scorePercent = Math.round((correctCount / totalQuestions) * 100) || 0;
  const passed = scorePercent >= 70;
  const timeTakenSeconds = (90 * 60) - state.timeRemaining;
  const timeTakenStr = `${Math.floor(timeTakenSeconds / 60)}m ${timeTakenSeconds % 60}s`;

  const handleRetake = () => {
    dispatch({ type: "RESET_EXAM" });
    setLocation("/");
  };

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scorePercent / 100) * circumference;

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header / Score Ring */}
        <div className="bg-card border border-card-border p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex flex-col items-center justify-center relative w-48 h-48 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96" cy="96" r={radius}
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-muted"
              />
              <motion.circle
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                cx="96" cy="96" r={radius}
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeLinecap="round"
                className={passed ? "text-emerald-500" : "text-destructive"}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-white">{scorePercent}%</span>
              <span className={`font-semibold mt-1 ${passed ? 'text-emerald-500' : 'text-destructive'}`}>
                {passed ? 'PASS' : 'FAIL'}
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-6 w-full text-center md:text-left">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Exam Results</h1>
              <p className="text-muted-foreground">
                You scored <strong className="text-white">{correctCount}</strong> out of <strong className="text-white">{totalQuestions}</strong> correctly.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-background/50 p-4 rounded-xl border flex flex-col items-center">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-2" />
                <span className="text-2xl font-bold text-white">{correctCount}</span>
                <span className="text-xs text-muted-foreground uppercase">Correct</span>
              </div>
              <div className="bg-background/50 p-4 rounded-xl border flex flex-col items-center">
                <XCircle className="w-6 h-6 text-destructive mb-2" />
                <span className="text-2xl font-bold text-white">{incorrectCount}</span>
                <span className="text-xs text-muted-foreground uppercase">Incorrect</span>
              </div>
              <div className="bg-background/50 p-4 rounded-xl border flex flex-col items-center">
                <AlertCircle className="w-6 h-6 text-muted-foreground mb-2" />
                <span className="text-2xl font-bold text-white">{unansweredCount}</span>
                <span className="text-xs text-muted-foreground uppercase">Unanswered</span>
              </div>
              <div className="bg-background/50 p-4 rounded-xl border flex flex-col items-center">
                <Clock className="w-6 h-6 text-primary mb-2" />
                <span className="text-lg font-bold text-white">{state.practiceMode ? 'N/A' : timeTakenStr}</span>
                <span className="text-xs text-muted-foreground uppercase">Time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-card border border-card-border p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-white mb-6">Category Breakdown</h2>
          <div className="space-y-4">
            {Object.entries(categoryStats).map(([cat, stats]) => {
              if (stats.total === 0) return null;
              const catPercent = Math.round((stats.correct / stats.total) * 100);
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-white">{cat}</span>
                    <span className="text-muted-foreground">{stats.correct}/{stats.total} ({catPercent}%)</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${catPercent}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full ${catPercent >= 70 ? 'bg-emerald-500' : catPercent >= 50 ? 'bg-amber-500' : 'bg-destructive'}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" className="w-full sm:w-auto px-8" asChild>
            <Link href="/review">
              <Search className="w-5 h-5 mr-2" />
              Review Answers
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto px-8" onClick={handleRetake}>
            <RotateCcw className="w-5 h-5 mr-2" />
            Retake Exam
          </Button>
        </div>
        
      </div>
    </div>
  );
}
