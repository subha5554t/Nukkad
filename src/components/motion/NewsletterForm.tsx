"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm() {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter a valid email address, like name@example.com.");
      return;
    }
    setError("");
    setSubscribed(true);
  }

  if (subscribed) {
    return (
      <GlassPanel
        tone="dark"
        rounded="card"
        className="flex min-h-[64px] items-center gap-3 px-4 py-3.5"
        role="status"
      >
        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8FE3C0]" aria-hidden="true" />
        <p className="text-body-sm text-white">
          You&apos;re on the list. Sample code <strong className="font-bold">NUKKAD100</strong> is
          ready for your first bag.
        </p>
      </GlassPanel>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <GlassPanel
        tone="dark"
        rounded="card"
        className="flex flex-col gap-2 p-2 sm:flex-row sm:items-center"
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[10px] bg-white px-3">
          <Mail className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            id={inputId}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className="min-w-0 flex-1 border-0 bg-transparent py-2.5 text-body-sm text-ink outline-none placeholder:text-muted focus-visible:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-white px-4 py-2.5 text-label-lg text-navy transition-colors hover:bg-soft active:scale-[0.98]"
        >
          Get my code
        </button>
      </GlassPanel>
      {error && (
        <p id={`${inputId}-error`} role="alert" className="mt-2 text-caption text-[#FFD0CC]">
          {error}
        </p>
      )}
      <p className="mt-2 text-caption text-white/70">
        By subscribing you agree to receive weekly deals. Unsubscribe anytime.
      </p>
    </form>
  );
}
