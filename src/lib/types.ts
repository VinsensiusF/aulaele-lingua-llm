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
