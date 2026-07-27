import { useEffect, useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useExam } from "@/context/ExamContext";
import { questions } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flag, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Grid3X3, Clock, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function Exam() {
  const [, setLocation] = useLocation();
  const { state, dispatch } = useExam();
  const [showMap, setShowMap] = useState(false);
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);

  // If no exam is in progress, redirect to home
  useEffect(() => {
    if (state.status === "idle") {
      setLocation("/");
    } else if (state.status === "finished") {
      setLocation("/results");
    }
  }, [state.status, setLocation]);

  // Timer logic
  useEffect(() => {
    if (state.status !== "in-progress" || state.practiceMode) return;
    
    const interval = setInterval(() => {
      if (state.timeRemaining <= 0) {
        clearInterval(interval);
        dispatch({ type: "FINISH_EXAM" });
      } else {
        dispatch({ type: "SET_REMAINING_TIME", payload: { time: state.timeRemaining - 1 } });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [state.timeRemaining, state.status, state.practiceMode, dispatch]);

  const activeQuestionIds = state.practiceMode ? state.practiceQuestions : questions.map(q => q.id);
  const totalQuestions = activeQuestionIds.length;
  
  if (totalQuestions === 0) return null; // Loading or invalid state

  const currentQuestionId = activeQuestionIds[state.currentQuestionIndex];
  const question = questions.find(q => q.id === currentQuestionId)!;
  const isAnswered = state.answers[currentQuestionId] !== undefined;
  const selectedAnswer = state.answers[currentQuestionId];
  const isCorrect = isAnswered && selectedAnswer === question.answer;
  const isFlagged = state.flagged[currentQuestionId];

  const handleAnswer = (idx: number) => {
    if (isAnswered) return; // Prevent changing answer once locked in
    dispatch({ type: "ANSWER_QUESTION", payload: { questionId: currentQuestionId, answerIndex: idx } });
  };

  const handleNext = () => {
    if (state.currentQuestionIndex < totalQuestions - 1) {
      dispatch({ type: "SET_CURRENT_QUESTION", payload: { index: state.currentQuestionIndex + 1 } });
    }
  };

  const handlePrev = () => {
    if (state.currentQuestionIndex > 0) {
      dispatch({ type: "SET_CURRENT_QUESTION", payload: { index: state.currentQuestionIndex - 1 } });
    }
  };

  const toggleFlag = () => {
    if (isFlagged) {
      dispatch({ type: "UNFLAG_QUESTION", payload: { questionId: currentQuestionId } });
    } else {
      dispatch({ type: "FLAG_QUESTION", payload: { questionId: currentQuestionId } });
    }
  };

  const handleFinish = () => {
    dispatch({ type: "FINISH_EXAM" });
    setLocation("/results");
  };

  const progressPercent = ((state.currentQuestionIndex + 1) / totalQuestions) * 100;
  const timeWarning = !state.practiceMode && state.timeRemaining < 600; // < 10 mins

  const getSquareColor = (qId: number) => {
    const qAns = state.answers[qId];
    if (qAns === undefined) {
      return state.flagged[qId] ? "bg-amber-500/80 border-amber-500" : "bg-card border-card-border";
    }
    const qCorrectAnswer = questions.find(q => q.id === qId)!.answer;
    const isQCorrect = qAns === qCorrectAnswer;
    if (state.flagged[qId]) return "bg-amber-500 border-amber-500";
    if (state.practiceMode) {
      return isQCorrect ? "bg-emerald-500 border-emerald-600" : "bg-destructive border-destructive";
    }
    return "bg-primary border-primary";
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => setShowMap(!showMap)}>
            <Grid3X3 className="w-4 h-4 mr-2" />
            Map
          </Button>
          <span className="text-sm font-medium text-muted-foreground hidden sm:inline">
            {state.practiceMode ? "Practice Mode" : "Exam Mode"}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-sm font-medium">
            Question {state.currentQuestionIndex + 1} of {totalQuestions}
          </div>
          {!state.practiceMode && (
            <div className={`flex items-center font-mono text-xl ${timeWarning ? 'text-destructive font-bold' : 'text-white'}`}>
              <Clock className={`w-5 h-5 mr-2 ${timeWarning ? 'animate-pulse' : ''}`} />
              {formatTime(state.timeRemaining)}
            </div>
          )}
        </div>
      </header>

      <Progress value={progressPercent} className="rounded-none h-1 bg-secondary" />

      {/* Main Content Grid */}
      <div className="flex-1 flex overflow-hidden">
        {/* Question Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="bg-secondary/50">{question.category}</Badge>
              <Badge 
                variant={
                  question.difficulty === "easy" ? "success" : 
                  question.difficulty === "medium" ? "warning" : "destructive"
                }
              >
                {question.difficulty.toUpperCase()}
              </Badge>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={toggleFlag}
                className={`ml-auto ${isFlagged ? 'text-amber-500 hover:text-amber-600' : 'text-muted-foreground'}`}
              >
                <Flag className="w-4 h-4 mr-2" fill={isFlagged ? "currentColor" : "none"} />
                {isFlagged ? "Flagged" : "Flag for review"}
              </Button>
            </div>

            {/* Question Text */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestionId}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold text-white leading-relaxed">
                  {question.question}
                </h2>

                {question.cliOutput && (
                  <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm font-mono text-gray-300 leading-normal">
                      <code>{question.cliOutput}</code>
                    </pre>
                  </div>
                )}

                {/* Options */}
                <div className="grid grid-cols-1 gap-3 pt-4">
                  {question.options.map((opt, idx) => {
                    let cardClass = "bg-card border-card-border hover:border-primary/50 cursor-pointer";
                    let icon = null;
                    
                    if (isAnswered) {
                      cardClass = "bg-card border-card-border opacity-70 cursor-default";
                      if (idx === question.answer) {
                        cardClass = "bg-emerald-500/10 border-emerald-500 text-white opacity-100";
                        icon = <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto" />;
                      } else if (idx === selectedAnswer) {
                        cardClass = "bg-destructive/10 border-destructive text-white opacity-100";
                        icon = <XCircle className="w-5 h-5 text-destructive ml-auto" />;
                      }
                    } else if (selectedAnswer === idx) {
                      cardClass = "bg-primary/20 border-primary text-white";
                    }

                    return (
                      <div 
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className={`p-4 rounded-xl border transition-all flex items-center ${cardClass}`}
                      >
                        <div className="w-8 h-8 rounded bg-background/50 border border-border flex items-center justify-center font-bold mr-4 text-muted-foreground shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="text-lg">{opt}</span>
                        {icon}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                {isAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-8 p-6 rounded-xl border ${isCorrect ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-destructive/5 border-destructive/20'}`}
                  >
                    <h3 className={`text-lg font-semibold mb-2 flex items-center ${isCorrect ? 'text-emerald-500' : 'text-destructive'}`}>
                      {isCorrect ? <CheckCircle2 className="w-5 h-5 mr-2" /> : <XCircle className="w-5 h-5 mr-2" />}
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      {question.explanation}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

          </div>
        </main>

        {/* Question Map Sidebar */}
        <AnimatePresence>
          {showMap && (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="border-l border-border bg-card overflow-y-auto hidden md:block shrink-0"
            >
              <div className="p-4 w-[320px]">
                <h3 className="font-semibold text-white mb-4">Question Map</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeQuestionIds.map((qId, idx) => (
                    <button
                      key={qId}
                      onClick={() => dispatch({ type: "SET_CURRENT_QUESTION", payload: { index: idx } })}
                      className={`w-8 h-8 flex items-center justify-center rounded text-xs font-medium border transition-colors hover:brightness-125
                        ${getSquareColor(qId)}
                        ${state.currentQuestionIndex === idx ? 'ring-2 ring-white ring-offset-2 ring-offset-card' : ''}
                      `}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center"><div className="w-3 h-3 bg-card border border-border rounded mr-2"></div> Unanswered</div>
                  <div className="flex items-center"><div className="w-3 h-3 bg-primary rounded mr-2"></div> Answered</div>
                  <div className="flex items-center"><div className="w-3 h-3 bg-amber-500 rounded mr-2"></div> Flagged</div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Nav */}
      <footer className="border-t border-border bg-card p-4 flex items-center justify-between z-10">
        <Button variant="outline" onClick={handlePrev} disabled={state.currentQuestionIndex === 0}>
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>

        {state.currentQuestionIndex === totalQuestions - 1 ? (
          <Button variant="destructive" onClick={() => setShowConfirmFinish(true)}>
            Finish Exam
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </footer>

      {/* Map overlay for mobile */}
      <AnimatePresence>
        {showMap && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur pt-20 p-4 overflow-y-auto"
          >
            <Button variant="ghost" className="absolute top-4 right-4" onClick={() => setShowMap(false)}>
              Close Map
            </Button>
            <h3 className="font-semibold text-white mb-4 text-xl">Question Map</h3>
            <div className="flex flex-wrap gap-3">
              {activeQuestionIds.map((qId, idx) => (
                <button
                  key={qId}
                  onClick={() => {
                    dispatch({ type: "SET_CURRENT_QUESTION", payload: { index: idx } });
                    setShowMap(false);
                  }}
                  className={`w-12 h-12 flex items-center justify-center rounded text-sm font-medium border
                    ${getSquareColor(qId)}
                    ${state.currentQuestionIndex === idx ? 'ring-2 ring-white ring-offset-2 ring-offset-background' : ''}
                  `}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finish Confirm Dialog */}
      {showConfirmFinish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-card border border-card-border p-6 rounded-xl max-w-md w-full shadow-2xl">
            <div className="flex items-center mb-4 text-amber-500">
              <AlertCircle className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-bold">Finish Exam?</h2>
            </div>
            <p className="text-muted-foreground mb-6">
              You are about to submit your exam. 
              {Object.keys(state.answers).length < totalQuestions && (
                <span className="block mt-2 text-destructive font-medium">
                  Warning: You have {totalQuestions - Object.keys(state.answers).length} unanswered questions!
                </span>
              )}
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowConfirmFinish(false)}>
                Return to Exam
              </Button>
              <Button variant="default" onClick={handleFinish}>
                Submit Exam
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
