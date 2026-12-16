/** Branded stand-in for listings that don't have photos yet. */
export function NoPhoto({ title, className = "" }: { title: string; className?: string }) {
  const name = title.split(",")[0];
  return (
    <div className={`flex items-center justify-center bg-oxblood-deep p-4 text-center ${className}`} aria-hidden>
      <div className="flex h-full w-full flex-col items-center justify-center border border-brass/35 px-6">
        <span className="font-display text-3xl font-medium leading-tight text-parchment sm:text-4xl">{name}</span>
        <span className="mt-4 text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-brass">Brochure and photos on request</span>
      </div>
    </div>
  );
}
