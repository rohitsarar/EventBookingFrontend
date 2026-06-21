const LEGEND = [
  { label: "Available", className: "bg-white border-slate-300" },
  { label: "Selected", className: "bg-violet-600 border-violet-600" },
  { label: "Reserved", className: "bg-amber-50 border-amber-300" },
  { label: "Booked", className: "bg-slate-100 border-slate-200" },
] as const;

export function SeatLegend() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {LEGEND.map(({ label, className }) => (
        <div key={label} className="flex items-center gap-1.5">
          <span
            className={`h-5 w-5 rounded border ${className} inline-block shrink-0`}
          />
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
