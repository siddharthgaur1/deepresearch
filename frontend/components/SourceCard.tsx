import type { Citation } from "@/lib/api";

function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function SourceCard({ citation }: { citation: Citation }) {
  return (
    <a href={citation.url} target="_blank" rel="noreferrer" className="group block border-t border-line py-4">
      <span className="line-clamp-2 font-medium transition-colors group-hover:text-accent">
        <span className="mr-2 tabular-nums text-muted">{citation.id}</span>
        {citation.title || citation.url}
      </span>
      <span className="mt-1 flex justify-between gap-3 text-sm text-muted">
        <span className="truncate">{host(citation.url)}</span>
        <span className={citation.verified ? "text-accent" : "text-spark"}>{citation.verified ? "Verified" : "Unverified"}</span>
      </span>
    </a>
  );
}
