export type Level = "A1" | "A2";

export type UnitMeta = {
  id: string; // e.g. "a2-u1"
  level: Level;
  number: number;
  title: string; // Spanish theme title
  titleEn: string;
  canDo: string[]; // English can-do goals
  grammar: string[]; // grammar points covered (Spanish terms)
  bookPage: number; // page in the student's own copy of the textbook
};

export type Exercise =
  | {
      kind: "choice";
      id: string;
      prompt: string;
      options: string[];
      answer: number; // index into options
      explain?: string;
    }
  | {
      kind: "fill";
      id: string;
      prompt: string; // use ___ for the gap
      answers: string[]; // accepted answers
      hint?: string;
      explain?: string;
    }
  | {
      kind: "order";
      id: string;
      prompt: string;
      words: string[]; // shuffled at runtime
      answer: string; // correct sentence
      explain?: string;
    };

export type GrammarLesson = {
  id: string;
  title: string;
  explanation: string; // markdown-lite: paragraphs separated by blank lines
  table?: { head: string[]; rows: string[][] };
  exercises: Exercise[];
};

export type Reading = {
  id: string;
  title: string;
  text: string;
  glossary: { es: string; en: string }[];
  questions: Exercise[];
};

export type WritingTask = {
  id: string;
  title: string;
  instructions: string;
  points: string[];
  minWords: number;
  maxWords: number;
};

export type SpeakingScenario = {
  id: string;
  title: string;
  goal: string; // English, shown to learner
  tutorRole: string; // who the AI plays, in English, for the prompt
  opener: string; // first Spanish line the tutor says
  targets: string[]; // grammar/vocab the learner should practise
};

export type VocabItem = { es: string; en: string; example?: string };

export type UnitContent = {
  unitId: string;
  intro: string;
  grammar: GrammarLesson[];
  reading: Reading[];
  writing: WritingTask[];
  speaking: SpeakingScenario[];
  vocab: VocabItem[];
};

// ---------- DELE mock exams ----------

export type ExamQuestion = { id: string; prompt: string; options: string[]; answer: number };

export type ReadingExamTask = {
  id: string;
  title: string;
  instructions: string;
  texts: { label?: string; body: string }[];
  questions: ExamQuestion[];
};

export type Line = { speaker: "A" | "B"; text: string };

export type ListeningExamTask = {
  id: string;
  title: string;
  instructions: string;
  // Each question plays its own clip, or all questions share one clip (shared = true).
  clips: Line[][];
  shared?: boolean;
  questions: ExamQuestion[];
};

export type WritingExamTask = {
  id: string;
  title: string;
  instructions: string;
  points: string[];
  minWords: number;
  maxWords: number;
  source?: string; // message the candidate replies to
};

export type SpeakingExamTask = {
  id: string;
  title: string;
  instructions: string;
  points?: string[];
  scene?: string; // described in words instead of a photo
  examinerLines?: string[]; // fixed examiner questions for interactive tasks
  prepSeconds: number;
  speakSeconds: number;
};

export type MockExam = {
  id: string;
  title: string;
  reading: { minutes: number; tasks: ReadingExamTask[] };
  listening: { minutes: number; tasks: ListeningExamTask[] };
  writing: { minutes: number; tasks: WritingExamTask[] };
  speaking: { minutes: number; tasks: SpeakingExamTask[] };
};
