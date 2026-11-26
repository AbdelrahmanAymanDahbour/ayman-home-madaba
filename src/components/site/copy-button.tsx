"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  label,
  ariaLabel,
  successTitle,
  variant = "light",
  className,
}: Readonly<{
  value: string;
  label: string;
  ariaLabel?: string;
  successTitle?: string;
  variant?: "light" | "dark";
  className?: string;
}>) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
      toast({
        title: successTitle ?? "تم النسخ",
        description: value,
      });
    } catch {
      toast({
        title: "تعذّر النسخ التلقائي",
        description: `يمكنك النسخ يدويًا: ${value}`,
      });
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        void handleCopy();
      }}
      aria-label={ariaLabel ?? label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2",
        variant === "dark"
          ? "border-gold/40 bg-warmwhite/10 text-warmwhite hover:bg-warmwhite/20 focus-visible:ring-gold"
          : "border-border bg-ivory/60 text-forest hover:border-gold hover:bg-ivory focus-visible:ring-gold",
        className
      )}
    >
      {copied ? (
        <Check className="size-3.5 text-gold shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5 text-gold shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? "تم النسخ" : label}</span>
    </button>
  );
}
