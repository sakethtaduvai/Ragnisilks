"use client";

import Script from "next/script";
import { useId, useState } from "react";
import { enquiryMessage, whatsappUrl } from "@ragni/shared";
import { sendEnquiry } from "@/api/clients/enquiries";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { siteUrl } from "@/lib/env";

interface Props {
  whatsapp: string;
  sareeCode?: string;
  sareeName?: string;
  reelUrl?: string;
  /** Show saree type / occasion pickers (general form) or not (saree-specific form). */
  general?: boolean;
  /** "Saree type" choices — built from the shop's categories and styles. */
  sareeTypes?: string[];
  /** "Occasion" choices — edited in the admin panel. */
  occasions?: string[];
  title?: string;
  className?: string;
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; via: "whatsapp" | "call" } | { kind: "error"; message: string };

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function EnquiryForm({ whatsapp, sareeCode, sareeName, reelUrl, general, sareeTypes = [], occasions = [], title = "Enquire about this saree", className }: Props) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const prefilled = enquiryMessage({
    sareeCode,
    sareeName,
    reelUrl,
    pageUrl: sareeCode ? `${siteUrl}/sarees/${sareeCode}` : undefined,
  });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const replyVia = (form.get("replyVia") as "whatsapp" | "call") ?? "whatsapp";
    const text = (key: string) => {
      const v = form.get(key);
      return typeof v === "string" && v !== "" ? v : undefined;
    };

    // Open the WhatsApp tab inside the click (so it isn't blocked as a pop-up), fill it in after saving.
    const tab = replyVia === "whatsapp" ? window.open("", "_blank") : null;
    setStatus({ kind: "sending" });
    setErrors({});
    const result = await sendEnquiry({
      name: text("name") ?? "",
      phone: text("phone") ?? "",
      sareeCode: sareeCode ?? "",
      reelUrl: reelUrl ?? "",
      sareeType: text("sareeType"),
      occasion: text("occasion"),
      message: text("message"),
      replyVia,
      consent: (form.get("consent") === "on") as true,
      website: text("website") ?? "",
      turnstileToken: text("cf-turnstile-response"),
      sourcePath: window.location.pathname,
    });
    if (result.ok) {
      setStatus({ kind: "sent", via: replyVia });
      if (tab) {
        // Include what the customer typed, so the chat opens with their full enquiry.
        const typed = text("message");
        const body = typed && typed !== prefilled ? `${prefilled}\n\n${typed}` : prefilled;
        tab.location.href = whatsappUrl(whatsapp, `${body}\n\n— ${text("name") ?? ""}`);
      }
    } else {
      tab?.close();
      if (result.fields) setErrors(result.fields);
      setStatus({ kind: "error", message: result.message });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className={cn("rounded-3xl bg-white p-8 text-center", className)}>
        <h3 className="font-display text-3xl font-semibold text-brown-800">Thank you — enquiry received</h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">
          {status.via === "whatsapp"
            ? "Our team will reply on WhatsApp with options and prices. Want to start the chat now?"
            : "Our team will call you back shortly."}
        </p>
        {status.via === "whatsapp" ? (
          <a
            href={whatsappUrl(whatsapp, prefilled)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-whatsapp px-6 font-semibold text-white"
          >
            <Icon name="chat" size={18} /> Open WhatsApp
          </a>
        ) : null}
      </div>
    );
  }

  const field = "min-h-12 w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-base text-ink";
  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-err`} className="text-sm text-[#9b1c1c]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className={cn("flex flex-col gap-4 rounded-3xl bg-white p-7 shadow-xl", className)}>
      <h3 className="font-display text-3xl font-semibold text-brown-800">{title}</h3>

      {sareeCode || reelUrl ? (
        <p className="rounded-xl bg-sand px-3 py-2.5 text-[13px] text-muted">
          {sareeCode ? `Saree code ${sareeCode}` : "This reel"} is attached to your enquiry automatically.
        </p>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-name`} className="text-sm font-semibold">Your name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} placeholder="Full name" className={field} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
          {fieldError("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-phone`} className="text-sm font-semibold">WhatsApp number</label>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91" className={field} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
          {fieldError("phone")}
        </div>
      </div>

      {general ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-type`} className="text-sm font-semibold">Saree type</label>
            <select id={`${id}-type`} name="sareeType" className={field}>
              {sareeTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-occ`} className="text-sm font-semibold">Occasion</label>
            <select id={`${id}-occ`} name="occasion" className={field}>
              {occasions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-msg`} className="text-sm font-semibold">Message <span className="font-normal text-muted">(optional)</span></label>
        <textarea id={`${id}-msg`} name="message" rows={3} maxLength={1000} defaultValue={general ? "" : prefilled} placeholder="Colour, budget, date — anything that helps" className={cn(field, "resize-y")} />
      </div>

      <fieldset className="flex flex-wrap items-center gap-x-6 gap-y-1">
        <legend className="mb-1 text-sm font-semibold">Reply me on</legend>
        <label className="flex min-h-11 items-center gap-2"><input type="radio" name="replyVia" value="whatsapp" defaultChecked className="size-[18px] accent-brown-800" /> WhatsApp</label>
        <label className="flex min-h-11 items-center gap-2"><input type="radio" name="replyVia" value="call" className="size-[18px] accent-brown-800" /> Phone call</label>
      </fieldset>

      {/* Honeypot — hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="flex items-start gap-2.5 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 size-[18px] flex-none accent-brown-800" />
        <span>
          I agree that Ragni Silks may contact me on this number about my enquiry. See our{" "}
          <a href="/policies/privacy" className="underline">privacy policy</a>.
        </span>
      </label>
      {fieldError("consent")}

      {turnstileSiteKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
        </>
      ) : null}

      {status.kind === "error" ? <p role="alert" className="text-sm text-[#9b1c1c]">{status.message}</p> : null}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="min-h-14 rounded-full bg-brown-800 px-6 text-base font-semibold tracking-wide text-cream hover:bg-brown-700 disabled:opacity-60"
      >
        {status.kind === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p className="text-center text-[13px] text-muted">Your number is only used to reply to this enquiry.</p>
    </form>
  );
}
