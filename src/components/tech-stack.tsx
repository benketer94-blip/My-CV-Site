import { useState } from "react";
import { LogoBall } from "@/components/logo-ball";

export type Tech = { name: string; path: string; about: string };

export function TechStack({ items }: { items: readonly Tech[] }) {
  const [active, setActive] = useState<string | null>(null);
  const current = items.find((t) => t.name === active);
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {items.map((t) => (
          <LogoBall key={t.name} name={t.name} path={t.path} selected={t.name === active} onSelect={() => setActive(t.name === active ? null : t.name)} />
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-20 rounded-2xl bg-background/40 p-4">
        {current ? (
          <>
            <p className="font-display text-lg">{current.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{current.about}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Tap a ball to learn what each one is.</p>
        )}
      </div>
    </div>
  );
}
