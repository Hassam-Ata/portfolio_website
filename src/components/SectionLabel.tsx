export function SectionLabel({ id, title }: { id: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
      <div>
        <div className="inline-flex items-center gap-2 font-mono text-xs border-brutal bg-ink px-2 py-1 mb-4">
          <span className="text-muted-foreground">//</span> {id.padStart(2, "0")} ·{" "}
        </div>
        <h2 className="font-display font-black tracking-[-0.03em] leading-[0.9] text-5xl sm:text-6xl lg:text-7xl max-w-3xl">
          {title}
        </h2>
      </div>
      <div className="font-mono text-xs text-muted hidden sm:block">
        ┌─ scroll ↓
        <br />
        └─ section.{id}
      </div>
    </div>
  );
}
