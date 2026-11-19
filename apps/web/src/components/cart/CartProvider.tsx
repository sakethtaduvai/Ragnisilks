"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { whatsappUrl } from "@ragni/shared";
import { siteUrl } from "@/lib/env";
import { Icon } from "@/components/ui/Icon";

export type CartItem = { code: string; name: string; image?: string; price?: number; quantity: number };
type CartContextValue = { items: CartItem[]; add: (item: Omit<CartItem, "quantity">) => boolean; openCart: () => void };
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE = "ragni-silks-cart-v1";
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
function readItems(value: string | null): CartItem[] {
  try {
    const data: unknown = JSON.parse(value || "[]");
    if (!Array.isArray(data)) return [];
    const seen = new Set<string>();
    return data.filter((i): i is CartItem => {
      if (!i || typeof i.code !== "string" || !/^[A-Za-z0-9_-]{1,80}$/.test(i.code) || seen.has(i.code) || typeof i.name !== "string" || i.name.length > 250 || !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 10) return false;
      if (i.price !== undefined && (typeof i.price !== "number" || !Number.isFinite(i.price) || i.price < 0)) return false;
      if (i.image !== undefined && (typeof i.image !== "string" || !/^(\/|https:\/\/)/.test(i.image))) return false;
      seen.add(i.code); return true;
    }).slice(0, 50);
  } catch { return []; }
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("CartProvider is required");
  return value;
}
export function CartProvider({ children, whatsapp, showPrices }: { children: ReactNode; whatsapp: string; showPrices: boolean }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try { setItems(readItems(localStorage.getItem(STORAGE))); } catch { /* Storage can be disabled. */ }
    setHydrated(true);
    const sync = (event: StorageEvent) => { if (event.key === STORAGE || event.key === null) setItems(readItems(event.newValue)); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => { if (hydrated) try { localStorage.setItem(STORAGE, JSON.stringify(items)); } catch { /* Keep an in-memory cart. */ } }, [items, hydrated]);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(""), 3500); return () => window.clearTimeout(timer); }, [notice]);
  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    const focus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    panel.showModal(); document.body.style.overflow = "hidden";
    return () => { panel.close(); document.body.style.overflow = overflow; focus?.focus(); };
  }, [open]);
  const add = (item: Omit<CartItem, "quantity">) => {
    const existing = items.find((entry) => entry.code === item.code);
    if (existing && existing.quantity >= 10) { setNotice("You can select up to 10 of each saree. Contact us for bulk orders."); return false; }
    if (!existing && items.length >= 50) { setNotice("Your cart holds 50 sarees. Send an enquiry for a larger selection."); return false; }
    setItems((previous) => {
      const existing = previous.find((i) => i.code === item.code);
      if (existing) return previous.map((i) => i.code === item.code ? { ...item, quantity: Math.min(i.quantity + 1, 10) } : i);
      return previous.length < 50 ? [...previous, { ...item, quantity: 1 }] : previous;
    });
    setNotice(`${item.name} added to your cart`);
    return true;
  };
  const update = (code: string, delta: number) => setItems((previous) => previous.map((i) => i.code === code ? { ...i, quantity: Math.max(1, Math.min(10, i.quantity + delta)) } : i));
  const totalQuantity = items.reduce((n, i) => n + i.quantity, 0);
  const allPriced = showPrices && items.every((i) => typeof i.price === "number");
  const message = `Hello Ragni Silks! I would like to enquire about these sarees:\n\n${items.map((i) => `${i.name} (${i.code}) — Qty ${i.quantity}\n${siteUrl}/sarees/${i.code}`).join("\n")}\n\nPlease confirm availability and prices.`;
  return (
    <CartContext.Provider value={{ items, add, openCart: () => setOpen(true) }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-5 z-[70] flex justify-center">
        {notice && !open && <div className="cart-toast pointer-events-auto flex max-w-md items-center gap-4 rounded-2xl border border-gold/30 bg-brown-950 px-5 py-4 text-cream shadow-xl"><span className="text-sm">{notice}</span><button type="button" onClick={() => { setNotice(""); setOpen(true); }} className="shrink-0 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-brown-950">View cart</button></div>}
      </div>
      <dialog ref={dialog} aria-labelledby="cart-heading" onClose={() => setOpen(false)} onCancel={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} className="cart-drawer fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[460px] border-0 bg-ivory p-0 text-ink shadow-2xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-6 py-5"><div><p className="eyebrow text-gold-text">Your selection</p><h2 id="cart-heading" className="mt-1 font-display text-3xl font-semibold">Your cart <span className="text-xl text-muted">({totalQuantity})</span></h2></div><button type="button" autoFocus aria-label="Close cart" onClick={() => setOpen(false)} className="flex size-11 items-center justify-center rounded-full border border-line hover:bg-sand"><Icon name="close" /></button></div>
          {items.length === 0 ? <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center"><span className="flex size-20 items-center justify-center rounded-full bg-sand text-gold-text"><Icon name="bag" size={32} /></span><h3 className="font-display text-3xl">A beautiful saree awaits</h3><p className="text-muted">Add your favourites and enquire about them together.</p><button type="button" onClick={() => setOpen(false)} className="rounded-full bg-brown-800 px-6 py-3 font-medium text-cream">Continue browsing</button></div> : <>
            <ul className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-6 py-6">{items.map((item) => <li key={item.code} className="cart-item flex gap-4 border-b border-line pb-5"><Link href={`/sarees/${item.code}`} onClick={() => setOpen(false)} className="h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">{item.image && <img src={item.image} alt={item.name} className="size-full object-cover" />}</Link><div className="min-w-0 flex-1"><Link href={`/sarees/${item.code}`} onClick={() => setOpen(false)} className="font-medium leading-snug hover:text-gold-text">{item.name}</Link><p className="mt-1 text-xs text-muted">{item.code}</p><p className="mt-2 text-sm font-medium">{showPrices && item.price !== undefined ? currency.format(item.price) : "Price on enquiry"}</p><div className="mt-3 flex items-center justify-between gap-2"><div className="inline-flex items-center rounded-full border border-line-strong"><button type="button" aria-label={`Decrease quantity of ${item.name}`} disabled={item.quantity <= 1} onClick={() => update(item.code, -1)} className="size-10 disabled:opacity-30">−</button><span className="min-w-5 text-center text-sm">{item.quantity}</span><button type="button" aria-label={`Increase quantity of ${item.name}`} disabled={item.quantity >= 10} onClick={() => update(item.code, 1)} className="size-10 disabled:opacity-30">+</button></div><button type="button" aria-label={`Remove ${item.name} from cart`} onClick={() => setItems((previous) => previous.filter((i) => i.code !== item.code))} className="min-h-10 text-xs text-muted underline underline-offset-4 hover:text-brown-800">Remove</button></div></div></li>)}</ul>
            <div className="border-t border-line bg-sand/60 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-5">{allPriced && <p className="mb-3 flex justify-between font-semibold"><span>Estimated total</span><span>{currency.format(items.reduce((n, i) => n + (i.price ?? 0) * i.quantity, 0))}</span></p>}<p className="mb-4 text-sm text-muted">Prices and availability are confirmed by our team.</p><a href={whatsappUrl(whatsapp, message)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brown-800 px-5 font-semibold text-cream transition hover:bg-brown-700"><Icon name="chat" size={18} /> Enquire about my cart</a><button type="button" onClick={() => setOpen(false)} className="mt-3 min-h-11 w-full text-sm font-medium text-muted hover:text-ink">Continue browsing</button></div>
          </>}
        </div>
      </dialog>
    </CartContext.Provider>
  );
}
