import type { Metadata } from "next";
import { notFound } from "next/navigation";

/**
 * Policy pages. Payment gateways check these before approving an account.
 * TEXT IS A STARTING DRAFT — have it reviewed for your business before launch.
 */
const POLICIES: Record<string, { title: string; body: string[] }> = {
  privacy: {
    title: "Privacy policy",
    body: [
      "When you send an enquiry we collect your name, phone number and message, and the saree or reel you asked about.",
      "We use these details only to reply to your enquiry by WhatsApp or phone. We do not sell or share them with anyone for marketing.",
      "Enquiries are stored securely and deleted after [retention period]. To see or delete your details, contact us on our official number.",
      "This policy follows India's Digital Personal Data Protection Act, 2023. [Business name, address and contact for privacy requests.]",
    ],
  },
  terms: {
    title: "Terms of use",
    body: [
      "Saree colours may look slightly different on screen. Prices and availability are confirmed by our team at the time of enquiry.",
      "[Add terms for orders, advances and reservations once online payments are enabled.]",
    ],
  },
  refund: {
    title: "Refund & exchange policy",
    body: ["[Exchange window, condition of the saree, and how refunds are paid — to be confirmed by the shop.]"],
  },
  shipping: {
    title: "Shipping policy",
    body: ["[Where we ship, delivery times, charges and insurance — to be confirmed by the shop.]"],
  },
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = POLICIES[(await params).slug];
  return policy ? { title: policy.title } : {};
}

export default async function PolicyPage({ params }: Props) {
  const policy = POLICIES[(await params).slug];
  if (!policy) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-20 md:px-10">
      <h1 className="font-display text-5xl font-semibold text-brown-800">{policy.title}</h1>
      <div className="mt-8 flex flex-col gap-4 text-[17px] leading-relaxed text-muted">
        {policy.body.map((p) => <p key={p}>{p}</p>)}
      </div>
    </article>
  );
}
