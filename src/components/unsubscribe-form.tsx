"use client";

import { useState } from "react";
import { unsubscribe } from "@/lib/unsubscribe";
import type { Dictionary } from "@/i18n/types";

type Status = "idle" | "loading" | "success" | "error" | "invalid";

export function UnsubscribeForm({
  copy,
  endpoint,
  userId,
  signature
}: {
  endpoint?: string;
  copy: Dictionary["unsubscribe"];
  userId?: string;
  signature?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  if (!userId || !signature || status === "invalid") {
    return <p className="mt-8 text-[16px] leading-[1.65] text-text-secondary">{copy.invalid}</p>;
  }

  async function submit() {
    if (!userId || !signature) return;
    setStatus("loading");
    setStatus(await unsubscribe(endpoint, userId, signature));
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
