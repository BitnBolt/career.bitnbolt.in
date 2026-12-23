"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SiteLogo } from "@/components/site-logo";
import {
  fetchCertificate,
  startCertificatePayment,
  verifyCertificatePayment,
  type CertificateInfo,
} from "@/lib/career-api";

type CashfreeInstance = {
  checkout: (options: {
    paymentSessionId: string;
    redirectTarget: string;
  }) => Promise<{ error?: { message?: string } }>;
};
type CashfreeWindow = Window & {
  Cashfree?: (options: { mode: string }) => CashfreeInstance;
};

const SDK_URL = "https://sdk.cashfree.com/js/v3/cashfree.js";

function loadCashfree(): Promise<NonNullable<CashfreeWindow["Cashfree"]>> {
  return new Promise((resolve, reject) => {
    const w = window as CashfreeWindow;
    if (w.Cashfree) return resolve(w.Cashfree);
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      reject(new Error("Payment page failed to load. Please try again."));
    };
    script.src = SDK_URL;
    script.onload = () => (w.Cashfree ? resolve(w.Cashfree) : fail());
    script.onerror = fail;
    document.body.appendChild(script);
  });
}

function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function CertificateView() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const returned = searchParams.get("payment") === "return";

  const [info, setInfo] = useState<CertificateInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let data = await fetchCertificate(token);
        if (returned && !data.certificate) {
          data = await verifyCertificatePayment(token).catch(() => data);
          if (!cancelled && !data.feePaidAt) {
            setMessage(
              "Payment is not confirmed yet. If money was deducted, check again in a few minutes before paying again.",
            );
          }
        }
        if (!cancelled) setInfo(data);
      } catch (error) {
        if (!cancelled) setMessage(errorMessage(error));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, returned]);

  const check = useCallback(async () => {
    const data = await verifyCertificatePayment(token);
    setInfo(data);
    setMessage(
      data.feePaidAt
        ? null
        : "Payment is not confirmed yet. If money was deducted, check again in a few minutes before paying again.",
    );
  }, [token]);

  const pay = async () => {
    setPaying(true);
    setMessage(null);
    try {
      const session = await startCertificatePayment(token);
      if (!session.alreadyPaid) {
        const Cashfree = await loadCashfree();
        const result = await Cashfree({ mode: session.mode }).checkout({
          paymentSessionId: session.paymentSessionId,
          redirectTarget: "_modal",
        });
        if (result?.error) {
          // Closing the window also lands here, so still check for a completed payment
          await check();
          return;
        }
      }
      await check();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setPaying(false);
    }
  };

  const recheck = async () => {
    setPaying(true);
    try {
      await check();
    } catch (error) {
      setMessage(errorMessage(error));
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-muted" role="status">
        Loading…
      </p>
    );
  }

  if (!info) {
    return (
      <div className="card-bitnbolt mx-auto max-w-lg p-6 text-center">
        <h1 className="heading-section">Certificate not available</h1>
        <p className="mt-3 text-sm text-muted">{message}</p>
        <p className="mt-2 text-sm text-muted">
          Open the link from your BitnBolt email, or write to careers@bitnbolt.com.
        </p>
      </div>
    );
  }

  if (info.certificate) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex justify-end print:hidden">
          <button type="button" onClick={() => window.print()} className="btn-primary">
            Print / save as PDF
          </button>
        </div>
        <article className="border-4 border-double border-[#0B1C2D] bg-white p-8 text-center sm:p-14">
          <div className="flex justify-center">
            <SiteLogo linked={false} heightClass="h-12" />
          </div>
          <h1 className="mt-8 text-2xl font-extrabold text-[#0B1C2D] sm:text-4xl">
            Certificate of Completion
          </h1>
          <p className="mt-8 text-sm text-muted">This certifies that</p>
          <p className="mt-2 break-words text-2xl font-bold text-[#0B1C2D] sm:text-3xl">
            {info.fullName}
          </p>
          <p className="mt-4 text-sm text-muted">has successfully completed</p>
          <p className="mt-2 text-lg font-semibold text-[#0B1C2D]">{info.jobTitle}</p>
          <p className="mt-2 text-sm text-foreground">
            at BitnBolt, from {formatDate(info.internshipStart)} to{" "}
            {formatDate(info.internshipEnd)}
          </p>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-gray-200 pt-4 text-xs text-muted">
            <span>Certificate no. {info.certificate.number}</span>
            <span>Issued {formatDate(info.certificate.issuedAt)}</span>
          </div>
        </article>
      </div>
    );
  }

  const feeDue =
    info.completed && info.compensationType === "paid_certificate" && !info.feePaidAt;

  return (
    <div className="card-bitnbolt mx-auto max-w-lg p-6">
      <h1 className="heading-section">Internship certificate</h1>
      <p className="mt-3 text-sm text-foreground">
        {info.fullName} · {info.jobTitle}
      </p>
      {feeDue ? (
        <>
          <div className="mt-6 flex items-center justify-between border-y border-gray-100 py-4">
            <span className="text-sm text-muted">Certificate fee</span>
            <span className="text-xl font-bold text-[#0B1C2D]">
              ₹{info.certificateFee?.toLocaleString("en-IN")}
            </span>
          </div>
          <p className="mt-4 text-sm text-muted">
            Your certificate is issued as soon as the payment is confirmed.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={pay}
              disabled={paying}
              className="btn-primary disabled:opacity-60"
            >
              {paying ? "Please wait…" : "Pay with Cashfree"}
            </button>
            {message && (
              <button
                type="button"
                onClick={recheck}
                disabled={paying}
                className="btn-secondary disabled:opacity-60"
              >
                Check payment
              </button>
            )}
          </div>
        </>
      ) : (
        <p className="mt-4 text-sm text-muted">
          {info.feePaidAt
            ? "Your payment is received. Your certificate is being prepared."
            : "Your certificate will appear here once your internship is marked complete."}
        </p>
      )}
      {message && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
