"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { careerBitnboltUrl } from "@/lib/auth/api";

export function LoginForm() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/profile";
  const [href, setHref] = useState("https://www.bitnbolt.in/auth/signin");

  useEffect(() => {
    setHref(careerBitnboltUrl(redirect));
  }, [redirect]);

  useEffect(() => {
    if (!isLoading && user) router.replace(redirect);
  }, [isLoading, user, redirect, router]);

  return (
    <div className="border border-border bg-surface">
      <div className="border-b border-border bg-surface-muted px-6 py-4">
        <h2 className="text-lg font-semibold text-foreground">Login with BitnBolt</h2>
        <p className="mt-1 text-sm text-muted">
          Career uses the same BitnBolt account and session as bitnbolt.in.
        </p>
      </div>

      <div className="space-y-4 p-6">
        <a
          href={href}
          className="block w-full border border-accent bg-accent py-2.5 text-center text-sm font-medium text-accent-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover"
        >
          Login with BitnBolt
        </a>
        <p className="text-center text-sm text-muted">
          If you are already signed in on bitnbolt.in, this continues with that same account.
        </p>
      </div>

      <p className="border-t border-border px-6 py-4 text-center text-sm text-muted">
        No account?{" "}
        <Link
          href={`/signup?redirect=${encodeURIComponent(redirect)}`}
          className="font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Create a BitnBolt account
        </Link>
      </p>
    </div>
  );
}
