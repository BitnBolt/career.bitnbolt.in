import { Suspense } from "react";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <main className="mx-auto w-full max-w-lg px-4 py-12">
      <Suspense fallback={<p className="text-sm text-muted">Loading sign up…</p>}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
