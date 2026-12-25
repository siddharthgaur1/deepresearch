"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitJob } from "@/lib/api";

const EXAMPLES = [
  "What are the tradeoffs between RAG and fine-tuning for domain-specific chatbots?",
  "How did the Transformer differ from earlier sequence models?",
];

const STEPS = [
  ["Plan", "The planner breaks the question into smaller ones."],
  ["Search", "Researchers, browsers and summarizers work through them in parallel."],
  ["Check", "The fact checker looks for each claim in at least two sources. The critic sends gaps back to the planner."],
  ["Write", "The writer drafts the report, and every citation is checked before you see it."],
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const { job_id } = await submitJob(query.trim());
      router.push(`/jobs/${job_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit job");
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:pt-10">
      <div>
        <h1 className="text-4xl leading-[1.1] sm:text-6xl">
          Ask once, get a report <span className="text-accent">you can check</span>
        </h1>
        <p className="mt-6 max-w-[52ch] text-lg text-muted">
          Nine agents split your question, search the web in parallel, compare every claim across sources, and write a cited report.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 rounded-2xl border border-edge bg-raised p-4 focus-within:border-accent">
          <label htmlFor="query" className="sr-only">
            Research question
          </label>
          <textarea
            id="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to know?"
            rows={3}
            className="w-full resize-none bg-transparent p-2 text-lg placeholder:text-muted focus:outline-none"
          />
          <div className="mt-2 flex items-center justify-between gap-4">
            <p role="alert" className="text-sm text-red-300">
              {error}
            </p>
            <button
              type="submit"
              disabled={submitting || !query.trim()}
              className="shrink-0 rounded-full bg-accent px-6 py-2.5 font-medium text-ground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              {submitting ? "Starting…" : "Start research"}
            </button>
          </div>
        </form>

        <div className="mt-6 flex flex-col items-start gap-2">
          {EXAMPLES.map((q) => (
            <button key={q} type="button" onClick={() => setQuery(q)} className="text-left text-muted transition-colors hover:text-accent">
              {q}
            </button>
          ))}
        </div>
      </div>

      <ol className="self-start">
        {STEPS.map(([title, text]) => (
          <li key={title} className="border-t border-line py-5">
            <h2 className="text-lg">{title}</h2>
            <p className="mt-1 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
