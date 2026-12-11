import { useRef, useState } from "react";
import { Music, PenLine, Mic } from "lucide-react";

const keys = [
  ["C", 261.63], ["D", 293.66], ["E", 329.63], ["F", 349.23], ["G", 392.0], ["A", 440.0], ["B", 493.88], ["C", 523.25],
] as const;
const blackAfter = new Set([0, 1, 3, 4, 5]);

export function BeyondCode() {
  const ctx = useRef<AudioContext | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);

  const play = (i: number, freq: number) => {
    ctx.current ??= new AudioContext();
    const ac = ctx.current;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.25, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 1.2);
    osc.connect(gain).connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 1.2);
    setPressed(i);
    window.setTimeout(() => setPressed((p) => (p === i ? null : p)), 180);
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 flex items-center gap-2 text-sm font-medium"><Music className="size-4" /> Pianist — give it a play</p>
        <div className="relative flex h-28 overflow-hidden rounded-xl shadow-[inset_0_2px_6px_oklch(0.1_0_0/0.4)]">
          {keys.map(([n, f], i) => (
            <button
              key={i}
              type="button"
              aria-label={`Play ${n}`}
              onClick={() => play(i, f)}
              className={`relative flex-1 border-r border-border bg-linear-to-b from-background to-card pb-2 text-[10px] text-muted-foreground transition last:border-r-0 ${pressed === i ? "translate-y-0.5 from-secondary" : ""}`}
            >
              <span className="absolute inset-x-0 bottom-1">{n}</span>
            </button>
          ))}
          {keys.map((_, i) =>
            blackAfter.has(i) ? (
              <span key={`b${i}`} aria-hidden className="pointer-events-none absolute top-0 z-10 h-[60%] w-[7%] rounded-b-md bg-linear-to-b from-chrome-lo to-chrome-deep shadow-md" style={{ left: `${((i + 1) / keys.length) * 100 - 3.5}%` }} />
            ) : null,
          )}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-background/40 p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium"><PenLine className="size-4" /> Books & poetry</p>
          <p className="font-serif text-sm italic leading-relaxed text-muted-foreground">
            “Corpus Christi nos non divellet.”<span className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />
          </p>
        </div>
        <div className="rounded-2xl bg-background/40 p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium"><Mic className="size-4" /> Songwriter</p>
          <div aria-hidden className="flex h-12 items-end gap-1">
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} className="eq-bar w-full rounded-full bg-linear-to-t from-chrome-deep to-chrome-mid" style={{ animationDelay: `${(i * 137) % 900}ms` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
