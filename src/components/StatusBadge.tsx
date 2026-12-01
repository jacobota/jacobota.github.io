const tone = {
  live: "bg-teal text-ink",
  progress: "bg-teal-soft text-ink",
  done: "bg-ink/10 text-ink",
} as const;

export type StatusTone = keyof typeof tone;

/** The softly pulsing dot for anything happening right now. The pulse is off for reduced motion. */
export function PulseDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-40 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
    </span>
  );
}

/** A project's status pill. Anything that is live right now ("Live", "Live, rebuilding") gets the pulse. */
export default function StatusBadge({ tone: t, status }: { tone: StatusTone; status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tone[t]}`}>
      {status.startsWith("Live") && <PulseDot />}
      {status}
    </span>
  );
}
