export type TopicId =
  | "flowchart"
  | "basics-io"
  | "conditionals"
  | "loops"
  | "lists"
  | "tuples-dicts"
  | "functions"
  | "oop";

export type QuestionType =
  | "mcq"
  | "multi-select"
  | "predict-output"
  | "code-editor"
  | "spot-bug"
  | "true-false";

export type FlowchartId =
  | "odd-squares"
  | "triangle-bug"
  | "bmi-branching";

export interface TraceTable {
  headers: string[];
  rows: string[][];
}

export interface QuestionExplanation {
  summary: string;
  uasTrap?: string;
  traceTable?: TraceTable;
  keyTakeaway?: string;
}

export interface BaseQuestion {
  id: string;
  topic: TopicId;
  type: QuestionType;
  difficulty: "easy" | "medium" | "tricky";
  isGenerated?: boolean;
  uasTag?: string; // e.g. "Pola UAS 2025 #19"
  prompt: string;
  code?: string;
  codeLanguage?: "python" | "pseudocode";
  flowchartId?: FlowchartId;
  explanation: QuestionExplanation;
}

export interface McqOption {
  id: string;
  label: string;
  isCode?: boolean;
}

export interface McqQuestion extends BaseQuestion {
  type: "mcq";
  options: McqOption[];
  correctOptionId: string;
}

export interface MultiSelectQuestion extends BaseQuestion {
  type: "multi-select";
  options: McqOption[];
  correctOptionIds: string[];
}

export interface PredictOutputQuestion extends BaseQuestion {
  type: "predict-output";
  expectedOutputs: string[]; // accepted trimmed outputs
  placeholder?: string;
  hint?: string;
}

export interface CodeEditorQuestion extends BaseQuestion {
  type: "code-editor";
  starterCode: string;
  solutionCode: string;
  /**
   * Python snippet appended after user code during Pyodide run
   * or expected stdout if testCode is omitted.
   */
  testCode?: string;
  expectedStdout?: string;
  /**
   * Lightweight fallback validation regexes if Pyodide hasn't loaded yet
   * or user clicks quick-check.
   */
  fallbackPatterns?: string[];
  hint?: string;
}

export interface SpotBugQuestion extends BaseQuestion {
  type: "spot-bug";
  codeLines: string[];
  bugLineIndex: number; // 0-based
  fixSummary: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: "true-false";
  correctAnswer: boolean;
}

export type QuizQuestion =
  | McqQuestion
  | MultiSelectQuestion
  | PredictOutputQuestion
  | CodeEditorQuestion
  | SpotBugQuestion
  | TrueFalseQuestion;

export interface ModuleSection {
  heading: string;
  body?: string;
  paragraphs?: string[];
  analogy?: { title: string; text: string };
  code?: string;
  codeCaption?: string;
  output?: string;
  traceTable?: TraceTable;
  wrongVsRight?: { wrong: string; right: string; why: string };
  trap?: string;
  quickCheck?: { question: string; answer: string };
}

export interface LearningModule {
  id: TopicId;
  issueNumber: string;
  title: string;
  subtitle: string;
  examWeight: string;
  accentTag: string;
  readingMinutes?: number;
  summary: string;
  introParagraphs?: string[];
  sections: ModuleSection[];
  cheatSheet: { term: string; detail: string }[];
}
