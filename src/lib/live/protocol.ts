// Messages exchanged in a live quiz room. The host is the referee: it owns the questions,
// the clock and the scores; players only send join and answer.

export type PlayerInfo = { pid: string; name: string };
export type ScoreRow = { pid: string; name: string; score: number; last: number; correct: boolean | null };

export type Msg = {
  join: PlayerInfo;
  answer: { pid: string; index: number; choice: number };
  lobby: { players: PlayerInfo[] };
  question: { index: number; total: number; prompt: string; options: string[]; seconds: number };
  reveal: { index: number; answer: number; board: ScoreRow[] };
  end: { board: ScoreRow[] };
  hello: Record<string, never>; // a player (re)connects and asks for the current state
};

/** Faster right answers score more: 1000 at once, down to 500 at the buzzer. */
export function points(correct: boolean, msLeft: number, msTotal: number) {
  if (!correct) return 0;
  return Math.round(500 + 500 * Math.max(0, Math.min(1, msLeft / msTotal)));
}

export const COLORS = ["#e11d48", "#2563eb", "#ca8a04", "#16a34a"]; // option tiles: red, blue, amber, green
export const SHAPES = ["▲", "◆", "●", "■"];
