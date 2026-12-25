"use client";

import Link from "next/link";
import { useAuth } from "@/components/providers/auth-provider";
import { displayName } from "@/lib/auth/types";

export function HeaderAccount() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) {
    return <span className="hidden h-9 w-16 md:block" aria-hidden />;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-gray-600 transition-colors hover:text-blue-600 md:flex"
      >
        Login with BitnBolt
      </Link>
    );
  }

  return (
    <div className="hidden items-center gap-1 md:flex">
      <Link
        href="/profile"
        className="min-h-11 max-w-[140px] truncate rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
      >
        {displayName(user.profile, user.email)}
      </Link>
      <Link
        href="/applications"
        className="min-h-11 rounded-lg px-2 py-2 text-sm font-medium text-gray-600 hover:text-blue-600"
      >
        Applications
      </Link>
      <button
        type="button"
        onClick={() => logout()}
        className="min-h-11 rounded-lg px-2 py-2 text-sm font-medium text-gray-600 hover:text-blue-600"
      >
        Sign out
      </button>
    </div>
  );
}
