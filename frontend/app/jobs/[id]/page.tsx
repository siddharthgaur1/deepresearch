"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { cancelJob, getJobStatus } from "@/lib/api";
import AgentFeed from "@/components/AgentFeed";
import ProgressBar from "@/components/ProgressBar";

export default function JobPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: job } = useQuery({
    queryKey: ["job", id],
    queryFn: () => getJobStatus(id),
    refetchInterval: (query) => (query.state.data?.status === "done" ? false : 2000),
  });

  if (job?.status === "done") {
    router.replace(`/reports/${id}`);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="max-w-[24ch] text-3xl leading-tight sm:text-4xl">{job?.query ?? "Loading…"}</h1>
        <p className="mt-3 text-sm text-muted">Job {id}</p>
      </div>

      {job && <ProgressBar status={job.status} />}

      {job && job.status !== "done" && job.status !== "failed" && job.status !== "cancelled" && (
        <button
          onClick={() => cancelJob(id)}
          className="self-start rounded-full border border-edge px-4 py-2 text-sm hover:border-red-300 hover:text-red-300"
        >
          Cancel job
        </button>
      )}

      {job?.error && <p className="text-sm text-red-300">{job.error}</p>}

      <AgentFeed jobId={id} />

      {job && (
        <p className="text-sm tabular-nums text-muted">
          {job.total_tokens.toLocaleString()} tokens · ${job.total_cost_usd.toFixed(4)}
        </p>
      )}
    </div>
  );
}
