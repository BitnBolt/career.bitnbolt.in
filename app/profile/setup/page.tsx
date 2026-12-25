"use client";

import { useRouter } from "next/navigation";
import { RequireAuth } from "@/components/auth/require-auth";
import { ProfileForm } from "@/components/auth/profile-form";

function SetupBody() {
  const router = useRouter();
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Career profile</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Complete your profile</h1>
        <p className="mt-2 text-sm text-muted">
          Add your name, contact details, headline, and as much project and background detail as you want.
        </p>
      </div>
      <ProfileForm submitLabel="Save and continue" onSaved={() => router.push("/profile")} />
    </main>
  );
}

export default function ProfileSetupPage() {
  return (
    <RequireAuth redirectTo="/profile/setup">
      <SetupBody />
    </RequireAuth>
  );
}
