import type { ScoreRow } from "@/lib/live/protocol";

/** Top three on steps: 2nd, 1st, 3rd, like a sports podium. */
export default function Podium({ board }: { board: ScoreRow[] }) {
  const steps = [
    { r: board[1], place: 2, h: "h-24", medal: "🥈" },
    { r: board[0], place: 1, h: "h-36", medal: "🥇" },
    { r: board[2], place: 3, h: "h-16", medal: "🥉" },
  ];
  return (
    <div className="flex items-end justify-center gap-3" data-testid="podium">
      {steps.map(({ r, place, h, medal }) =>
        r ? (
          <div key={place} className="w-28 text-center">
            <div className="text-3xl">{medal}</div>
            <div className="truncate font-semibold">{r.name}</div>
            <div className="font-mono text-sm text-muted">{r.score}</div>
            <div className={`${h} mt-1 rounded-t-xl bg-accent/80 pt-2 text-2xl font-bold text-on-accent`}>{place}</div>
          </div>
        ) : null,
      )}
    </div>
  );
}
