const barHeights = ["42%", "58%", "50%", "70%", "62%", "88%", "76%"];
const kpiLabels = ["KPIs", "Trends", "Compare"];

export function DashboardVisual() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-sm rounded-2xl border border-line bg-surface p-5 shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Performance Dashboard
          </p>
          <p className="mt-1 font-display text-xl leading-tight text-ink">
            Financial Overview
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
          Power BI
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {kpiLabels.map((label) => (
          <div key={label} className="rounded-xl border border-line bg-paper p-3">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent" />
              <div className="h-1.5 w-7 rounded-full bg-muted/30" />
            </div>
            <div className="mt-2.5 h-3 w-10 rounded-full bg-ink/20" />
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-line bg-paper p-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Performance overview
          </p>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="size-1.5 rounded-full bg-accent/30" />
          </div>
        </div>
        <div className="mt-4 flex h-28 items-end gap-2">
          {barHeights.map((height, index) => (
            <div
              key={index}
              className={`flex-1 rounded-t-md ${
                index === barHeights.length - 2 ? "bg-accent" : "bg-accent/25"
              }`}
              style={{ height }}
            />
          ))}
        </div>
        <div className="mt-2 h-px w-full bg-line" />
      </div>
    </div>
  );
}

export function RecordsVisual() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface shadow-card"
    >
      <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-3">
        <span className="size-2.5 rounded-full bg-accent/45" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2 font-mono text-[10px] text-muted">
          emergency_records.xlsx
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Patient Records
          </p>
          <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
            Python · Tkinter
          </span>
        </div>

        <ul className="mt-3 space-y-2">
          {[0, 1, 2, 3].map((row) => (
            <li
              key={row}
              className="flex items-center gap-3 rounded-xl border border-line bg-paper px-3 py-2.5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft font-mono text-[10px] font-semibold text-accent">
                {`0${row + 1}`}
              </span>
              <div className="flex-1 space-y-1.5">
                <div
                  className="h-1.5 rounded-full bg-ink/15"
                  style={{ width: `${70 - row * 8}%` }}
                />
                <div
                  className="h-1.5 rounded-full bg-ink/10"
                  style={{ width: `${45 - row * 5}%` }}
                />
              </div>
              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
                Saved
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
