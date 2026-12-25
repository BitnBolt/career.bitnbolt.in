"use client";

import Link from "next/link";
import { RequireAuth } from "@/components/auth/require-auth";
import { ProfileForm } from "@/components/auth/profile-form";
import { useAuth } from "@/components/providers/auth-provider";

function ProfileBody() {
  const { user } = useAuth();
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Career profile</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Your candidate profile</h1>
        <p className="mt-2 text-sm text-muted">
          This profile is separate from the BitnBolt shop account. Add projects, education, experience, and the rest of your background so the hiring team can review it.
        </p>
        <p className="mt-2 text-sm text-muted">{user?.email}</p>
        <Link href="/applications" className="mt-3 inline-block text-sm font-medium text-accent hover:text-accent-hover">
          View applications
        </Link>
      </div>
      <ProfileForm />
    </main>
  );
}

export default function ProfilePage() {
  return (
    <RequireAuth redirectTo="/profile">
      <ProfileBody />
    </RequireAuth>
  );
}
