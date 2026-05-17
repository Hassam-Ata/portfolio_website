const items = [
  "FULL-STACK",
  "AI-POWERED",
  "MICROSERVICES",
  "EVENT-DRIVEN",
  "SCALABLE",
  "TYPE-SAFE",
  "PRODUCTION-READY",
  "DEVELOPER-FOCUSED",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="border-y-[3px] border-ink bg-acid overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-3 font-display font-black text-2xl sm:text-3xl tracking-tight">
        {row.map((t, i) => (
          <span key={i} className="px-6 flex items-center gap-6">
            {t}
            <span className="w-3 h-3 bg-ink rotate-45" />
          </span>
        ))}
      </div>
    </div>
  );
}
