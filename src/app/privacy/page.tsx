export const metadata = { title: "Privacy | AulaELE" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-3xl font-bold">Privacy</h1>
      <p className="text-muted">Short version: most of AulaELE runs in your own browser, and only the AI features send text to a third party.</p>

      <h2 className="text-xl font-semibold">What stays in your browser</h2>
      <p>Your unit scores, XP and streak, review deck, mistake notebook, notes, exam date and game results are stored in your browser&apos;s local storage. They never leave your device unless you sign in. Clearing your browser data deletes them.</p>

      <h2 className="text-xl font-semibold">What is sent to Google Gemini</h2>
      <p>When you use the <b>AI tutor</b> (speaking role-plays), <b>writing feedback</b> or the <b>DELE mock exam marking</b>, the text you write or say is sent to Google&apos;s Gemini API to generate the reply and the marks. Spoken answers are converted to text by your browser first; no audio is uploaded by AulaELE.</p>
      <p>This demo uses Gemini&apos;s free tier. Under Google&apos;s terms for that tier, <b>Google may use these prompts to improve its products and human reviewers may read them</b>. Don&apos;t include personal information (your full name, address, health details) in what you write or say to the tutor.</p>

      <h2 className="text-xl font-semibold">Speech recognition</h2>
      <p>Voice input and the pronunciation check use your browser&apos;s built-in speech recognition. In some browsers (Chrome, for example) the browser sends the audio to its own vendor to transcribe it. That happens between you and your browser, under its privacy policy.</p>

      <h2 className="text-xl font-semibold">If you sign in</h2>
      <p>Sign-in is optional. If it is enabled, your email address and unit scores are stored in a Supabase database so your progress follows you between devices. Each account can only read its own rows.</p>

      <h2 className="text-xl font-semibold">Live quiz</h2>
      <p>Nicknames and answers in a live quiz are relayed in real time between the players in that room and are not stored.</p>

      <h2 className="text-xl font-semibold">Limits</h2>
      <p>To keep the demo free, each visitor gets a limited number of AI requests per day. The server sees your IP address to apply that limit and does not store it.</p>
    </article>
  );
}
