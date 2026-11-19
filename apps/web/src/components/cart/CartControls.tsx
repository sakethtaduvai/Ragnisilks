"use client";

import { useEffect, useRef, useState } from "react";
import { type Saree } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "./CartProvider";

export function CartTrigger() {
  const { items, openCart } = useCart();
  const count = items.reduce((n, i) => n + i.quantity, 0);
  return <button type="button" onClick={openCart} aria-label={`View cart, ${count} items`} aria-haspopup="dialog" className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-brown-800 transition hover:border-gold hover:bg-sand"><Icon name="bag" size={21} />{count > 0 && <span key={count} className="cart-count absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-brown-800 px-1 text-[11px] font-semibold leading-5 text-cream">{count}</span>}</button>;
}

export function AddToCart({ saree, showPrice }: { saree: Saree; showPrice: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const unavailable = saree.stock !== "available";
  return <button type="button" disabled={unavailable} onClick={() => {
    const success = add({ code: saree.code, name: saree.name, image: saree.images[0]?.url, price: showPrice && saree.price !== null ? saree.price : undefined });
    if (!success) return;
    setAdded(true); clearTimeout(timer.current); timer.current = setTimeout(() => setAdded(false), 1600);
  }} aria-label={unavailable ? `${saree.name} is ${saree.stock}` : `Add ${saree.name} to cart`} className={`add-cart-button flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border px-2 py-2.5 text-xs font-semibold sm:gap-2 sm:px-4 sm:text-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${added ? "border-whatsapp bg-whatsapp text-white" : "border-line-strong bg-ivory text-brown-800 hover:border-brown-800 hover:bg-sand"}`}><Icon name={added ? "check" : "bag"} size={17} className={added ? "cart-count" : undefined} />{unavailable ? (saree.stock === "sold" ? "Sold out" : "Reserved") : added ? "Added to cart" : "Add to cart"}</button>;
}
