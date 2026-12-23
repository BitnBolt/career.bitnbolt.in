import type { Metadata } from "next";
import { Suspense } from "react";
import { CertificateView } from "@/components/certificate-view";

export const metadata: Metadata = {
  title: "Internship certificate",
  robots: { index: false, follow: false },
  // The URL holds a private token, so never send it to other sites
  referrer: "no-referrer",
};

export default function CertificatePage() {
  return (
    <main className="section-container w-full py-10">
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <CertificateView />
      </Suspense>
    </main>
  );
}
