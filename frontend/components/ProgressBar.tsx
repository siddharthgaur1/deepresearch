const STAGES = ["queued", "planning", "researching", "verifying", "writing", "done"];

export default function ProgressBar({ status }: { status: string }) {
  const index = Math.max(STAGES.indexOf(status), 0);
  const isFailed = status === "failed" || status === "cancelled";

  if (isFailed) return <p className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-red-200">This job was {status}.</p>;

  return (
    <ol className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6">
      {STAGES.map((s, i) => (
        <li key={s} aria-current={s === status ? "step" : undefined}>
          <div
            className={`h-1 rounded-full transition-colors duration-500 ${i < index ? "bg-accent" : i === index ? "bg-spark" : "bg-line"}`}
          />
          <span className={`mt-2 block text-sm capitalize ${i <= index ? "text-ink" : "text-muted"}`}>{s}</span>
        </li>
      ))}
    </ol>
  );
}
