"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Report } from "@/lib/api";
import { downloadBlob, getReportPdf } from "@/lib/api";
import SourceCard from "./SourceCard";

const CONFIDENCE: Record<string, string> = {
  "[HIGH]": "bg-accent/15 text-accent",
  "[MEDIUM]": "bg-spark/15 text-spark",
  "[LOW]": "bg-red-300/15 text-red-300",
  "[UNVERIFIED]": "bg-red-300/15 text-red-300",
};

// The writer tags each claim with a bold "[HIGH]"; show those as labels.
function Strong({ children }: { children?: React.ReactNode }) {
  const tag = typeof children === "string" ? CONFIDENCE[children] : undefined;
  if (!tag) return <strong>{children}</strong>;
  return <strong className={`mr-1 rounded-md px-2 py-0.5 text-sm capitalize ${tag}`}>{String(children).slice(1, -1).toLowerCase()}</strong>;
}

export default function ReportViewer({ report }: { report: Report }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
      <article className="report min-w-0">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ strong: Strong }}>
          {report.markdown}
        </ReactMarkdown>
      </article>

      <aside className="lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto">
        <div className="mb-8 flex gap-2">
          <button
            onClick={() => downloadBlob(new Blob([report.markdown], { type: "text/markdown" }), `report-${report.job_id}.md`)}
            className="rounded-full border border-edge px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Download .md
          </button>
          <button
            onClick={async () => downloadBlob(await getReportPdf(report.job_id), `report-${report.job_id}.pdf`)}
            className="rounded-full border border-edge px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Export PDF
          </button>
        </div>

        {report.citations.length > 0 && (
          <div>
            <h2 className="mb-3 text-lg">
              {report.citations.length} sources, {report.citations.filter((c) => c.verified).length} verified
            </h2>
            <div>
              {report.citations.map((c) => (
                <SourceCard key={c.id} citation={c} />
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
