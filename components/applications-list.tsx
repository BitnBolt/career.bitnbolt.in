"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchMyApplications } from "@/lib/auth/api";
import type { JobApplication } from "@/lib/auth/types";

const statusLabels: Record<string, string> = {
  payment_pending: "Payment pending",
  submitted: "Submitted",
  under_review: "Under review",
  interview: "Interview",
  offered: "Offered",
  active: "Active",
  completed: "Completed",
  rejected: "Not selected",
  withdrawn: "Withdrawn",
};

export function ApplicationsList() {
  const [applications, setApplications] = useState<JobApplication[] | null>(null);

  useEffect(() => {
    fetchMyApplications().then(setApplications);
  }, []);

  if (!applications) {
    return <p className="text-sm text-muted">Loading applications…</p>;
  }

  if (applications.length === 0) {
    return (
      <div className="border border-border bg-surface p-8 text-center">
        <p className="font-medium text-foreground">No applications yet</p>
        <p className="mt-2 text-sm text-muted">
          Browse internship tracks and submit your first application with this email.
        </p>
        <Link
          href="/internships"
          className="mt-4 inline-block text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          View internship tracks
        </Link>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border border border-border bg-surface">
      {applications.map((app) => (
        <li
          key={app.id}
          className="flex flex-col gap-3 p-5 transition-colors hover:bg-surface-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-medium text-foreground">{app.jobTitle}</p>
            <p className="mt-1 text-xs text-muted">
              Applied{" "}
              {new Date(app.submittedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
          <span className="bg-chip-bg px-2 py-1 text-xs font-medium text-foreground">
            {statusLabels[app.status] || app.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
