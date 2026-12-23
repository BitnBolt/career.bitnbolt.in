type CashfreeInstance = {
  checkout: (options: {
    paymentSessionId: string;
    redirectTarget: string;
  }) => Promise<{ error?: { message?: string } }>;
};
type CashfreeFactory = (options: { mode: string }) => CashfreeInstance;
type CashfreeWindow = Window & { Cashfree?: CashfreeFactory };

const SDK_URL = "https://sdk.cashfree.com/js/v3/cashfree.js";

function loadCashfree(): Promise<CashfreeFactory> {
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

/**
 * Open the Cashfree window. Resolves when it closes, whether or not the person paid,
 * so callers must always verify the payment with the server afterwards.
 */
export async function openCashfreeCheckout(paymentSessionId: string, mode: string) {
  const Cashfree = await loadCashfree();
  await Cashfree({ mode }).checkout({ paymentSessionId, redirectTarget: "_modal" });
}
