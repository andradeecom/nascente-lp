"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/types";

type Status = "idle" | "loading" | "success" | "error";

export function UnsubscribeForm({
  copy,
  userId,
  signature
}: {
  copy: Dictionary["unsubscribe"];
  userId?: string;
  signature?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  if (!userId || !signature) {
    return <p className="mt-8 text-[16px] leading-[1.65] text-text-secondary">{copy.invalid}</p>;
  }

  async function submit() {
    setStatus("loading");
    try {
      const query = new URLSearchParams({ u: userId!, s: signature! });
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/research-emails/unsubscribe?${query}`,
        { method: "POST" }
      );
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="mt-8 text-[17px] leading-[1.65] text-text-primary">{copy.success}</p>;
  }

  return (
    <div className="mt-8 flex flex-col items-start gap-4">
      <button
        type="button"
        onClick={submit}
        disabled={status === "loading"}
        className="rounded-[10px] bg-primary px-7 py-3.5 text-[16px] font-semibold text-white transition-opacity disabled:opacity-60"
      >
        {status === "loading" ? copy.confirming : copy.confirm}
      </button>
      {status === "error" && <p className="text-[15px] text-text-secondary">{copy.error}</p>}
    </div>
  );
}
