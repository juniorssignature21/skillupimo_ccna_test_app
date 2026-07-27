import { createContext, useContext, useEffect, useReducer, ReactNode } from "react";
import { questions } from "@/data/questions";

export type ExamState = {
  status: "idle" | "in-progress" | "finished";
  answers: Record<number, number>; // questionId -> selectedOptionIndex
  flagged: Record<number, boolean>;
  timeRemaining: number; // in seconds
  currentQuestionIndex: number;
  
  // Practice mode specific
  practiceMode: boolean;
  practiceCategory: string | null;
  practiceQuestions: number[]; // Array of question IDs
};

type ExamAction =
  | { type: "START_EXAM" }
  | { type: "START_PRACTICE"; payload: { category: string } }
  | { type: "ANSWER_QUESTION"; payload: { questionId: number; answerIndex: number } }
  | { type: "FLAG_QUESTION"; payload: { questionId: number } }
  | { type: "UNFLAG_QUESTION"; payload: { questionId: number } }
  | { type: "SET_REMAINING_TIME"; payload: { time: number } }
  | { type: "SET_CURRENT_QUESTION"; payload: { index: number } }
  | { type: "FINISH_EXAM" }
  | { type: "RESET_EXAM" };

const EXAM_DURATION = 90 * 60; // 90 minutes in seconds

const initialState: ExamState = {
  status: "idle",
  answers: {},
  flagged: {},
  timeRemaining: EXAM_DURATION,
  currentQuestionIndex: 0,
  practiceMode: false,
  practiceCategory: null,
  practiceQuestions: [],
};

function examReducer(state: ExamState, action: ExamAction): ExamState {
  switch (action.type) {
    case "START_EXAM":
      return {
        ...initialState,
        status: "in-progress",
      };
    case "START_PRACTICE": {
      const categoryQuestions = questions
        .filter((q) => q.category === action.payload.category)
        .map((q) => q.id);
      return {
        ...initialState,
        status: "in-progress",
        practiceMode: true,
        practiceCategory: action.payload.category,
        practiceQuestions: categoryQuestions,
      };
    }
    case "ANSWER_QUESTION":
      return {
        ...state,
        answers: { ...state.answers, [action.payload.questionId]: action.payload.answerIndex },
      };
    case "FLAG_QUESTION":
      return {
        ...state,
        flagged: { ...state.flagged, [action.payload.questionId]: true },
      };
    case "UNFLAG_QUESTION":
      return {
        ...state,
        flagged: { ...state.flagged, [action.payload.questionId]: false },
      };
    case "SET_REMAINING_TIME":
      return {
        ...state,
        timeRemaining: action.payload.time,
      };
    case "SET_CURRENT_QUESTION":
      return {
        ...state,
        currentQuestionIndex: action.payload.index,
      };
    case "FINISH_EXAM":
      return {
        ...state,
        status: "finished",
      };
    case "RESET_EXAM":
      return initialState;
    default:
      return state;
  }
}

type ExamContextType = {
  state: ExamState;
  dispatch: React.Dispatch<ExamAction>;
};

const ExamContext = createContext<ExamContextType | undefined>(undefined);

const STORAGE_KEY = "ccna-exam-state";

export function ExamProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(examReducer, initialState, (initial) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to load exam state from localStorage", e);
    }
    return initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save exam state to localStorage", e);
    }
  }, [state]);

  return (
    <ExamContext.Provider value={{ state, dispatch }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error("useExam must be used within an ExamProvider");
  }
  return context;
}
