import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-lg px-4 py-12">
      <Suspense fallback={<p className="text-sm text-muted">Loading sign in…</p>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
