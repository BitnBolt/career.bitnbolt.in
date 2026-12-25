"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { careerBitnboltSignupUrl, careerBitnboltUrl } from "@/lib/auth/api";

export function SignupForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/profile/setup";
  const [signupHref, setSignupHref] = useState("https://www.bitnbolt.in/auth/signup");
  const [loginHref, setLoginHref] = useState("https://www.bitnbolt.in/auth/signin");

  useEffect(() => {
    setSignupHref(careerBitnboltSignupUrl(redirect));
    setLoginHref(careerBitnboltUrl(redirect));
  }, [redirect]);

  return (
    <div className="border border-border bg-surface">
      <div className="border-b border-border bg-surface-muted px-6 py-4">
        <h2 className="text-lg font-semibold text-foreground">Create a BitnBolt account</h2>
        <p className="mt-1 text-sm text-muted">
          Career uses your BitnBolt account. After you create it, you come back here with the same session.
        </p>
      </div>

      <div className="space-y-4 p-6">
        <a
          href={signupHref}
          className="block w-full border border-accent bg-accent py-2.5 text-center text-sm font-medium text-accent-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover"
        >
          Create BitnBolt account
        </a>
        <a
          href={loginHref}
          className="block w-full border border-border py-2.5 text-center text-sm font-medium text-foreground transition-colors hover:border-accent"
        >
          Login with BitnBolt
        </a>
      </div>

      <p className="border-t border-border px-6 py-4 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent transition-colors hover:text-accent-hover">
          Login with BitnBolt
        </Link>
      </p>
    </div>
  );
}
