"use client";

import Script from "next/script";
import { useId, useState } from "react";
import { whatsappUrl } from "@ragni/shared";
import { sendEnquiry } from "@/api/clients/enquiries";
import { Icon } from "@/components/ui/Icon";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Cart enquiry: saves the selection in the database (so the shop never loses a lead),
 * then opens WhatsApp with the same list and photo links ready to send.
 */
export function CartEnquiry({ whatsapp, items, whatsappText }: { whatsapp: string; items: { code: string; quantity: number }[]; whatsappText: string }) {
  const id = useId();
  const [state, setState] = useState<{ kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; fields: Record<string, string> }>({ kind: "idle" });
  const waLink = whatsappUrl(whatsapp, whatsappText);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (key: string) => (typeof form.get(key) === "string" ? (form.get(key) as string) : "");
    // Open the tab now (inside the click) so the browser doesn't treat it as a pop-up later.
    const tab = window.open("", "_blank");
    setState({ kind: "sending" });
    const summary = `Cart: ${items.map((i) => `${i.code} x${i.quantity}`).join(", ")}`.slice(0, 1000);
    const result = await sendEnquiry({
      name: text("name"),
      phone: text("phone"),
      sareeCode: "",
      reelUrl: "",
      message: summary,
      replyVia: "whatsapp",
      consent: (form.get("consent") === "on") as true,
      website: text("website"),
      turnstileToken: text("cf-turnstile-response") || undefined,
      sourcePath: window.location.pathname,
    });
    if (result.ok) {
      setState({ kind: "sent" });
      if (tab) tab.location.href = waLink;
      else window.location.href = waLink;
    } else {
      tab?.close();
      setState({ kind: "error", message: result.message, fields: result.fields ?? {} });
    }
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="text-center">
        <p className="font-semibold text-brown-800">Enquiry saved — opening WhatsApp…</p>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-white">
          <Icon name="chat" size={18} /> Open WhatsApp
        </a>
      </div>
    );
  }

  const field = "min-h-11 w-full rounded-xl border border-line-strong bg-white px-3 py-2 text-base text-ink";
  const errors = state.kind === "error" ? state.fields : {};
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="sr-only">Your name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} placeholder="Your name" className={field} aria-invalid={Boolean(errors.name)} />
          {errors.name ? <p className="mt-1 text-xs text-[#9b1c1c]">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="sr-only">WhatsApp number</label>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="WhatsApp number" className={field} aria-invalid={Boolean(errors.phone)} />
          {errors.phone ? <p className="mt-1 text-xs text-[#9b1c1c]">{errors.phone}</p> : null}
        </div>
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="flex items-start gap-2 text-xs text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 size-[16px] flex-none accent-brown-800" />
        <span>I agree that Ragni Silks may contact me on this number about my enquiry.</span>
      </label>
      {errors.consent ? <p className="text-xs text-[#9b1c1c]">{errors.consent}</p> : null}
      {turnstileSiteKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-theme="light" />
        </>
      ) : null}
      {state.kind === "error" ? (
        <p role="alert" className="text-sm text-[#9b1c1c]">
          {state.message}{" "}
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="underline">Send on WhatsApp anyway</a>
        </p>
      ) : null}
      <button type="submit" disabled={state.kind === "sending"} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown-800 px-5 font-semibold text-cream transition hover:bg-brown-700 disabled:opacity-60">
        <Icon name="chat" size={18} /> {state.kind === "sending" ? "Sending…" : "Enquire on WhatsApp"}
      </button>
    </form>
  );
}
