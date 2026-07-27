import { useState } from "react";
import { Link, useLocation } from "wouter";
import { CATEGORIES } from "@/data/questions";
import { Button } from "@/components/ui/button";
import { useExam } from "@/context/ExamContext";
import { ArrowLeft, PlayCircle } from "lucide-react";

export default function Practice() {
  const [, setLocation] = useLocation();
  const { dispatch } = useExam();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleStartPractice = () => {
    if (selectedCategory) {
      dispatch({ type: "START_PRACTICE", payload: { category: selectedCategory } });
      setLocation("/exam");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/"><ArrowLeft className="w-5 h-5" /></Link>
          </Button>
          <h1 className="text-3xl font-bold text-white">Category Practice</h1>
        </div>
        
        <p className="text-muted-foreground text-lg">
          Select a category to practice specific topics without a timer. Explanations will be shown immediately after answering each question.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`p-6 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[120px] ${
                selectedCategory === category
                  ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(4,159,217,0.2)]"
                  : "bg-card border-card-border hover:border-primary/50 hover:bg-card/80"
              }`}
            >
              <span className="font-semibold text-white leading-tight mb-4">{category}</span>
              {selectedCategory === category && (
                <div className="flex items-center text-primary text-sm font-medium mt-auto">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Selected
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex justify-end pt-8 border-t border-border mt-8">
          <Button 
            size="lg" 
            disabled={!selectedCategory} 
            onClick={handleStartPractice}
            className="px-8"
          >
            Start Practice
          </Button>
        </div>
      </div>
    </div>
  );
}
