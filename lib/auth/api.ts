import { normalizeProfile, type JobApplication, type UserAccount, type UserProfile } from "./types";

type CareerPayload = {
  id: string;
  email: string;
  name?: string;
  profileComplete?: boolean;
  profile?: Partial<UserProfile>;
};

async function careerFetch(path: string, init?: RequestInit) {
  const res = await fetch(`/api/career${path}`, {
    credentials: "include",
    cache: "no-store",
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const data = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
    data?: unknown;
  };
  return { res, data };
}

function toAccount(payload: CareerPayload): UserAccount {
  return {
    id: payload.id,
    email: payload.email,
    name: payload.name || "",
    profileComplete: Boolean(payload.profileComplete),
    profile: normalizeProfile(payload.profile),
  };
}

export async function fetchCareerSession(): Promise<UserAccount | null> {
  const { res, data } = await careerFetch("/auth/session");
  if (!res.ok || !data.data) return null;
  return toAccount(data.data as CareerPayload);
}

export async function loginCareer(email: string, password: string) {
  const { res, data } = await careerFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok || !data.data) return { error: data.message || "Could not sign in." };
  return { user: toAccount(data.data as CareerPayload) };
}

export async function signupCareer(
  email: string,
  password: string,
  firstName: string,
  lastName: string,
) {
  const { res, data } = await careerFetch("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ email, password, firstName, lastName }),
  });
  if (!res.ok || !data.data) return { error: data.message || "Could not create the account." };
  return { user: toAccount(data.data as CareerPayload) };
}

export async function logoutCareer() {
  await careerFetch("/auth/logout", { method: "POST" });
}

export async function saveCareerProfile(profile: UserProfile) {
  const { res, data } = await careerFetch("/profile", {
    method: "PUT",
    body: JSON.stringify(profile),
  });
  if (!res.ok || !data.data) return { error: data.message || "Could not save the profile." };
  return { user: toAccount(data.data as CareerPayload) };
}

export async function fetchMyApplications(): Promise<JobApplication[]> {
  const { res, data } = await careerFetch("/applications/mine");
  if (!res.ok || !Array.isArray(data.data)) return [];
  return data.data as JobApplication[];
}

function bitnboltAuthHost() {
  const local = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  return local ? "http://localhost:3000" : "https://www.bitnbolt.in";
}

function careerReturnUrl(nextPath: string) {
  return `${window.location.origin}${nextPath.startsWith("/") ? nextPath : "/profile"}`;
}

export function careerBitnboltUrl(nextPath: string) {
  return `${bitnboltAuthHost()}/api/career/auth/google?next=${encodeURIComponent(careerReturnUrl(nextPath))}`;
}

export function careerBitnboltSignupUrl(nextPath: string) {
  const callbackUrl = `/api/career/auth/google?next=${encodeURIComponent(careerReturnUrl(nextPath))}`;
  return `${bitnboltAuthHost()}/auth/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`;
}

export function careerGoogleUrl(nextPath: string) {
  return careerBitnboltUrl(nextPath);
}
