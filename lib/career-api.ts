export type CompensationType = "unpaid" | "stipend" | "paid_certificate";

export type CareerJob = {
  _id: string;
  title: string;
  slug: string;
  type: string;
  category: string;
  department?: string;
  location?: string;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  duration?: string;
  compensationType?: CompensationType;
  stipend?: string;
  certificateFee?: number;
  openings?: number;
  applicationDeadline?: string;
  isOpen?: boolean;
  updatedAt?: string;
};

export type ApplicationPayload = {
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  college?: string;
  degree?: string;
  graduationYear?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  preferredTrack?: string;
  coverLetter?: string;
  resumeUrl?: string;
  resumeFileName?: string;
  source?: string;
  acceptedCertificateFee?: number;
};

export type CertificateInfo = {
  fullName: string;
  jobTitle: string;
  completed: boolean;
  confirmed: boolean;
  canPay: boolean;
  compensationType: CompensationType;
  certificateFee?: number;
  feePaidAt?: string;
  internshipStart?: string;
  internshipEnd?: string;
  certificate: { number: string; issuedAt: string } | null;
};

export type CertificatePaymentSession =
  | { alreadyPaid: true }
  | { alreadyPaid: false; paymentSessionId: string; mode: string };

/** Fee the applicant must accept, or undefined when the role has none. */
export function certificateFeeFor(job?: CareerJob): number | undefined {
  return job?.compensationType === "paid_certificate" ? job.certificateFee : undefined;
}

/** One-line payment terms for a role. */
export function compensationText(job: CareerJob): string | null {
  if (job.compensationType === "paid_certificate") {
    return `Internship fee: ₹${job.certificateFee?.toLocaleString("en-IN")}, paid when you apply. Includes your certificate on completion.`;
  }
  if (job.stipend) return `Stipend: ${job.stipend}`;
  // Older roles have no payment type set, so claim nothing about them
  return job.compensationType === "unpaid" ? "Unpaid role. No fee is charged." : null;
}

/**
 * Browser → same-origin `/api/career/*` (proxied by next.config rewrites).
 * Server → absolute backend URL.
 */
function apiBase() {
  if (typeof window !== "undefined") return "";
  return (
    process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") ||
    "https://www.bitnbolt.in"
  );
}

export async function fetchCareerJobs(params?: {
  type?: string;
  category?: string;
}): Promise<CareerJob[]> {
  const search = new URLSearchParams();
  if (params?.type) search.set("type", params.type);
  if (params?.category) search.set("category", params.category);
  search.set("pageSize", "50");

  const res = await fetch(`${apiBase()}/api/career/jobs?${search}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to load jobs");
  const data = (await res.json()) as { items?: CareerJob[] };
  return data.items || [];
}

export async function fetchCareerJob(idOrSlug: string): Promise<CareerJob | null> {
  const res = await fetch(`${apiBase()}/api/career/jobs/${idOrSlug}`, {
    next: { revalidate: 60 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load job");
  return (await res.json()) as CareerJob;
}

/** Client-side fetch (no cache). */
export async function fetchCareerJobsClient(): Promise<CareerJob[]> {
  const res = await fetch(`/api/career/jobs?pageSize=50`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load jobs");
  const data = (await res.json()) as { items?: CareerJob[] };
  return data.items || [];
}

export async function fetchCareerJobClient(
  idOrSlug: string,
): Promise<CareerJob | null> {
  const res = await fetch(`/api/career/jobs/${idOrSlug}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load job");
  return (await res.json()) as CareerJob;
}

export async function submitCareerApplication(
  payload: ApplicationPayload,
): Promise<{ success: boolean; message: string; paymentToken?: string }> {
  const res = await fetch(`/api/career/applications`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      source: payload.source || "career.bitnbolt.in",
    }),
  });
  const data = (await res.json()) as {
    success?: boolean;
    message?: string;
    data?: { paymentToken?: string };
  };
  if (!res.ok) {
    return {
      success: false,
      message: data.message || "Failed to submit application",
    };
  }
  return {
    success: true,
    message: data.message || "Application submitted",
    paymentToken: data.data?.paymentToken,
  };
}

async function certificateRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/career/certificate${path}`, { cache: "no-store", ...init });
  const body = (await res.json().catch(() => ({}))) as { message?: string; data?: T };
  if (!res.ok || !body.data) {
    throw new Error(body.message || "Something went wrong. Please try again.");
  }
  return body.data;
}

function postToken(token: string): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  };
}

export function fetchCertificate(token: string) {
  return certificateRequest<CertificateInfo>(`?token=${encodeURIComponent(token)}`);
}

export function startCertificatePayment(token: string) {
  return certificateRequest<CertificatePaymentSession>("/pay", postToken(token));
}

export function verifyCertificatePayment(token: string) {
  return certificateRequest<CertificateInfo>("/verify", postToken(token));
}

export function findJobForCategory(
  jobs: CareerJob[],
  categoryId: string,
): CareerJob | undefined {
  return (
    jobs.find((j) => j.slug === categoryId) ||
    jobs.find(
      (j) =>
        j.category.toLowerCase().replace(/[^a-z0-9]+/g, "-") === categoryId,
    )
  );
}

export async function fetchCapStatusClient(): Promise<{
  isOpen: boolean;
  jobId: string | null;
  title: string;
}> {
  const res = await fetch(`/api/career/cap`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load CAP status");
  return (await res.json()) as {
    isOpen: boolean;
    jobId: string | null;
    title: string;
  };
}
