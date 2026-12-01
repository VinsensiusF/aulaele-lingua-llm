import Link from "next/link";

/** Shown wherever learner text goes to the AI, so nobody sends personal details by surprise. */
export default function AiNotice() {
  return (
    <p className="text-xs text-muted">
      Your text is sent to Google Gemini for feedback. Don&apos;t include personal details. <Link href="/privacy" className="underline">Privacy</Link>
    </p>
  );
}
