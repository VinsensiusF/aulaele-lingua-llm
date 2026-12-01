"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";

export default function Login() {
  const sb = getSupabase();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  if (!sb)
    return (
      <div className="mx-auto max-w-sm space-y-3">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p>Sign-in is not set up on this server yet. Your progress is saved in this browser.</p>
      </div>
    );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const { error } = await sb!.auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/auth/callback` } });
    if (error) setError(error.message); else setSent(true);
  }

  async function google() {
    await sb!.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback` } });
  }

  return (
    <div className="mx-auto max-w-sm space-y-6">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="text-muted">Save your progress across devices. No password: we email you a link.</p>
      {sent ? (
        <p className="rounded-lg bg-soft p-4">Check your inbox for the sign-in link.</p>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <input type="email" required className="input w-full" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
          <button className="btn-primary w-full justify-center">Email me a link</button>
        </form>
      )}
      <button onClick={google} className="btn-secondary w-full justify-center">Continue with Google</button>
      {error && <p className="text-bad">{error}</p>}
    </div>
  );
}
