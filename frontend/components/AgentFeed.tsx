"use client";

import { useEffect, useState } from "react";
import { subscribeToJobEvents, type JobEvent } from "@/lib/websocket";

export default function AgentFeed({ jobId }: { jobId: string }) {
  const [events, setEvents] = useState<JobEvent[]>([]);

  useEffect(() => {
    return subscribeToJobEvents(jobId, (event) => {
      setEvents((prev) => [...prev, event].slice(-100));
    });
  }, [jobId]);

  return (
    <div className="max-h-[28rem] overflow-y-auto rounded-2xl border border-line bg-raised p-6">
      <h2 className="mb-3 text-lg">What the agents are doing</h2>
      {events.length === 0 && <p className="text-muted">Waiting for updates…</p>}
      {events.map((e, i) => (
        <div key={i} className="grid gap-x-4 border-t border-line py-2.5 sm:grid-cols-[9rem_1fr]">
          <span className="text-accent">{(e.agent ?? e.event).replace(/_/g, " ")}</span>
          <span>{e.message}</span>
        </div>
      ))}
    </div>
  );
}
