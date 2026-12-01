"use client";

import type { RealtimeChannel } from "@supabase/supabase-js";
import { getSupabase } from "../supabase";

// A room is like a walkie-talkie channel: everyone tuned to the same code hears every message.
// Supabase Realtime (free tier) carries it across devices; without Supabase we fall back to
// BroadcastChannel, which only reaches other tabs in the same browser (handy for local testing).

export type Room = {
  send: (event: string, payload: unknown) => void;
  on: (event: string, cb: (payload: unknown) => void) => void;
  ready: Promise<void>;
  close: () => void;
  crossDevice: boolean;
};

export function openRoom(code: string): Room {
  const listeners = new Map<string, ((p: unknown) => void)[]>();
  const emit = (event: string, payload: unknown) => listeners.get(event)?.forEach((cb) => cb(payload));
  const on = (event: string, cb: (p: unknown) => void) => listeners.set(event, [...(listeners.get(event) ?? []), cb]);

  const sb = getSupabase();
  if (sb) {
    const ch: RealtimeChannel = sb.channel(`aula-live-${code}`, { config: { broadcast: { self: false } } });
    ch.on("broadcast", { event: "*" }, (msg) => emit(msg.event, msg.payload));
    const ready = new Promise<void>((resolve) => ch.subscribe((status) => status === "SUBSCRIBED" && resolve()));
    return {
      send: (event, payload) => void ch.send({ type: "broadcast", event, payload }),
      on,
      ready,
      close: () => void sb.removeChannel(ch),
      crossDevice: true,
    };
  }

  const bc = new BroadcastChannel(`aula-live-${code}`);
  bc.onmessage = (e) => emit(e.data.event, e.data.payload);
  return {
    send: (event, payload) => bc.postMessage({ event, payload }),
    on,
    ready: Promise.resolve(),
    close: () => bc.close(),
    crossDevice: false,
  };
}

export const newCode = () => String(Math.floor(100000 + Math.random() * 900000));
export const newId = () => Math.random().toString(36).slice(2, 10);
