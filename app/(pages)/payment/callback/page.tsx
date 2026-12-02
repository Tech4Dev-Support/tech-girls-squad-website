"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CustomButton from "@/components/UI/CustomButton";

interface VerifyResponse {
  success: boolean;
  category: "success" | "failed" | "processing" | "unknown" | "invalid";
  status?: string;
  reference?: string;
  amount?: number;
  expectedAmount?: number | null;
  customer?: string;
  copiesForMe?: number;
  copiesToGift?: number;
  orderType?: "Purchase" | "Gift" | "Donation" | string;
  dispatchDays?: string;
  error?: string;
}

// Shared layout for the result pages: illustration on the left (on top on
// phones), text on the right. Sizes follow the final Figma design.
function ResultLayout({
  image,
  imageAlt,
  imageClassName,
  title,
  children,
}: {
  image: string;
  imageAlt: string;
  imageClassName: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-dvh flex flex-col md:flex-row items-center justify-center gap-9 md:gap-16 px-6 py-10 md:px-16">
      <div className="w-full md:w-140 shrink-0 flex items-center justify-center">
        <Image
          src={image}
          alt={imageAlt}
          width={1000}
          height={1000}
          sizes="(min-width: 768px) 560px, 260px"
          className={`h-auto ${imageClassName}`}
          priority
        />
      </div>

      <div className="w-full md:w-135 shrink-0 flex flex-col items-center md:items-start text-center md:text-start">
        <h1 className="text-black text-[28px] md:text-[56px] font-fredoka font-bold leading-[1.2]">
          {title}
        </h1>
        {children}
      </div>
    </main>
  );
}

function SentTo({ email }: { email: string }) {
  if (!email) return null;
  return (
    <p className="mt-3 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
      We&apos;ve sent a confirmation to{" "}
      <span className="text-primary">{email}</span>.
    </p>
  );
}

function SummaryCard({ rows }: { rows: [string, string | number][] }) {
  return (
    <div className="w-full mt-5 md:mt-6 bg-section rounded-2xl flex flex-col py-2 px-5 text-start">
      {rows.map(([label, value], i) => (
        <div
          key={label}
          className={`w-full flex items-center justify-between gap-4 py-3 font-manrope text-sm md:text-lg leading-[1.5]
            ${i > 0 ? "border-t border-[#00000014]" : ""}`}
        >
          <span className="text-black/65 font-normal">{label}</span>
          <span className="text-black font-semibold text-end">{value}</span>
        </div>
      ))}
    </div>
  );
}

function BackAndHelp() {
  return (
    <>
      <CustomButton href="/" className="w-full! md:w-fit! mt-5 md:mt-6">
        Back to Tech Girls Squad
      </CustomButton>

      <p className="mt-5 md:mt-6 font-manrope text-[13px] md:text-base leading-[1.5] text-black opacity-65">
        Need help?{" "}
        <Link
          target="_blank"
          rel="noopener noreferrer"
          href="mailto:techgirlssquad@tech4dev.com"
          className="text-primary"
        >
          techgirlssquad@tech4dev.com
        </Link>
      </p>
    </>
  );
}

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_DURATION_MS = 60_000;

function PaymentCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const reference =
    searchParams.get("reference") || searchParams.get("trxref") || "";

  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "processing_timeout"; reference: string }
    | { kind: "success"; data: VerifyResponse }
    | { kind: "error"; message: string; reference?: string }
  >(() =>
    reference
      ? { kind: "loading" }
      : {
        kind: "error",
        message: "No payment reference was provided.",
      }
  );

  useEffect(() => {
    if (!reference) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    const startedAt = Date.now();

    const verify = async () => {
      try {
        const res = await fetch(
          `/api/payments/verify/${encodeURIComponent(reference)}`,
          { cache: "no-store" }
        );
        const data = (await res.json()) as VerifyResponse;

        if (cancelled) return;

        if (data.category === "success") {
          setState({ kind: "success", data });
          return;
        }

        if (data.category === "failed") {
          router.replace("/order/failed");
          return;
        }

        if (data.category === "processing") {
          if (Date.now() - startedAt >= MAX_POLL_DURATION_MS) {
            setState({ kind: "processing_timeout", reference });
            return;
          }
          timeoutId = setTimeout(verify, POLL_INTERVAL_MS);
          return;
        }

        setState({
          kind: "error",
          reference,
          message:
            data.error ||
            "We couldn't verify this payment reference. Please check your email or reach out to us.",
        });
      } catch (err) {
        console.error("Payment verification request failed:", err);
        if (cancelled) return;

        if (Date.now() - startedAt < MAX_POLL_DURATION_MS) {
          timeoutId = setTimeout(verify, POLL_INTERVAL_MS);
          return;
        }

        setState({ kind: "processing_timeout", reference });
      }
    };

    verify();

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [reference, router]);

  if (state.kind === "loading") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 py-12 text-center">
        <div
          aria-hidden="true"
          className="h-14 w-14 rounded-full border-4 border-[#F9EAF2] border-t-primary animate-spin"
        />
        <div className="space-y-2 max-w-md">
          <h1 className="text-dark text-3xl md:text-4xl font-fredoka font-bold">
            Confirming your payment...
          </h1>
          <p className="text-foreground font-manrope text-base md:text-lg">
            Please wait a moment while we verify your transaction.
          </p>
        </div>
      </main>
    );
  }

  if (state.kind === "processing_timeout") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 py-12 text-center">
        <div className="w-full max-w-xl space-y-6">
          <h1 className="text-dark text-3xl md:text-5xl font-fredoka font-bold leading-[110%]">
            Still confirming your payment.
          </h1>
          <p className="text-dark font-manrope text-base md:text-lg">
            Your payment is taking a little longer than usual to confirm. Your
            reference is{" "}
            <span className="text-primary font-semibold">{state.reference}</span>.
            We&apos;ll email your confirmation once it clears. If you have any
            questions, contact us at{" "}
            <a
              href="mailto:techgirlssquad@tech4dev.com"
              className="text-primary hover:underline"
            >
              techgirlssquad@tech4dev.com
            </a>
            .
          </p>
          <div className="pt-2">
            <CustomButton href="/">Back to Tech Girls Squad</CustomButton>
          </div>
        </div>
      </main>
    );
  }

  if (state.kind === "error") {
    return (
      <ResultLayout
        image="/payment-failed.png"
        imageAlt=""
        imageClassName="w-65 md:w-140 -mb-9 md:mb-0"
        title="We couldn't confirm that payment."
      >
        <p className="mt-3 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
          {state.message}
        </p>
        {state.reference && (
          <p className="mt-3 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
            Reference: <span className="text-primary">{state.reference}</span>
          </p>
        )}
        <BackAndHelp />
      </ResultLayout>
    );
  }

  // Success pages: Donation, Buy (with optional gifted copies) and Gift
  const { data } = state;
  const displayReference = data.reference || reference;
  const customerEmail = data.customer || "";
  const copiesForMe = Number(data.copiesForMe ?? 0);
  const copiesToGift = Number(data.copiesToGift ?? 0);
  const amountNaira = Math.round(Number(data.amount ?? 0) / 100);
  const isDonation = data.orderType === "Donation";
  // Same number of days as the confirmation email (DISPATCH_DAYS on the server)
  const dispatchDays = data.dispatchDays || "5";

  // 1. Donation
  if (isDonation) {
    return (
      <ResultLayout
        image="/donation-success.png"
        imageAlt=""
        imageClassName="w-65 md:w-140 -mb-9 md:mb-0"
        title="Thank you for backing the next volume!"
      >
        <SentTo email={customerEmail} />
        <SummaryCard
          rows={[
            ["Reference", displayReference],
            ["Amount", `₦${amountNaira.toLocaleString()}`],
          ]}
        />
        <p className="mt-5 md:mt-6 font-manrope text-[15px] md:text-lg leading-[1.5] text-black opacity-80">
          Your support helps us write the next volume and put it in more
          girls&rsquo; hands.
        </p>
        <BackAndHelp />
      </ResultLayout>
    );
  }

  // 2. Buy, with extra rows when copies were also gifted
  if (copiesForMe > 0) {
    const rows: [string, string | number][] = [
      ["Order number", displayReference],
      ["Copies", copiesForMe],
    ];
    if (copiesToGift > 0) {
      rows.push(["Gifted copies", copiesToGift]);
      rows.push(["Goes to", "Girls or school libraries in need"]);
    }
    rows.push(["Delivery", `Within ${dispatchDays} working days`]);

    return (
      <ResultLayout
        image="/order.png"
        imageAlt=""
        imageClassName="w-47.5 md:w-103.5"
        title="Thank you for your order!"
      >
        <SentTo email={customerEmail} />
        <SummaryCard rows={rows} />
        <BackAndHelp />
      </ResultLayout>
    );
  }

  // 3. Gift only
  return (
    <ResultLayout
      image="/order-gift.png"
      imageAlt=""
      imageClassName="w-44.5 md:w-96 -translate-x-2.5 md:-translate-x-5 md:translate-y-2"
      title="Thank you for your order!"
    >
      <SentTo email={customerEmail} />
      <SummaryCard
        rows={[
          ["Order number", displayReference],
          ["Gifted copies", copiesToGift],
          ["Goes to", "Girls or school libraries in need"],
        ]}
      />
      <BackAndHelp />
    </ResultLayout>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 py-12 text-center">
          <div
            aria-hidden="true"
            className="h-14 w-14 rounded-full border-4 border-[#F9EAF2] border-t-primary animate-spin"
          />
          <p className="text-foreground font-manrope text-base md:text-lg">
            Confirming your payment...
          </p>
        </main>
      }
    >
      <PaymentCallbackContent />
    </Suspense>
  );
}
