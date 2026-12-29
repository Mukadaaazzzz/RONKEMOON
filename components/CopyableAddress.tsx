"use client";

import { useState } from "react";

type CopyableAddressProps = {
  address: string;
  label: string;
  className: string;
};

export default function CopyableAddress({ address, label, className }: CopyableAddressProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <button className={className} type="button" onClick={copyAddress} aria-label={`Copy ${label}`}>
      <span>{address}</span>
      <span aria-live="polite">{copyStatus === "copied" ? "COPIED" : copyStatus === "error" ? "COPY FAILED" : "📋"}</span>
    </button>
  );
}
