import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_POLICIES } from "@ragni/shared";
import { getPolicy } from "@/server/services/content.service";

/**
 * Policy pages. Payment gateways check these before approving an account.
 * The text is edited in the admin panel ("Policy pages"); the drafts in @ragni/shared show until then.
 */
type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

export function generateStaticParams() {
  return DEFAULT_POLICIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = await getPolicy((await params).slug);
  return policy ? { title: policy.title } : {};
}

export default async function PolicyPage({ params }: Props) {
  const policy = await getPolicy((await params).slug);
  if (!policy) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-20 md:px-10">
      <h1 className="font-display text-5xl font-semibold text-brown-800">{policy.title}</h1>
      <div className="mt-8 flex flex-col gap-4 text-[17px] leading-relaxed text-muted">
        {policy.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </article>
  );
}
