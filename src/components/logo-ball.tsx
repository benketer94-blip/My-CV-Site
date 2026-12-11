export function LogoBall({ name, path, selected, onSelect }: { name: string; path: string; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} aria-pressed={selected} className="logo-ball flex cursor-pointer flex-col items-center gap-2 rounded-2xl outline-hidden focus-visible:ring-3 focus-visible:ring-ring">
      <span className={`sphere grid size-20 place-items-center transition ${selected ? "scale-110 ring-3 ring-foreground/40" : ""}`}>
        <svg viewBox="0 0 24 24" className="size-9 drop-shadow-[0_1px_0_oklch(1_0_0/0.7)]" aria-hidden>
          <path d={path} fill="var(--chrome-deep)" opacity="0.85" />
        </svg>
      </span>
      <span className={`text-xs font-medium ${selected ? "text-foreground" : "text-muted-foreground"}`}>{name}</span>
    </button>
  );
}
