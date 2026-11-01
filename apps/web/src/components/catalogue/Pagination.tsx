import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export function Pagination({ page, totalPages, hrefFor }: { page: number; totalPages: number; hrefFor: (p: number) => string }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );
  const circle = "flex size-11 items-center justify-center rounded-full";

  return (
    <nav aria-label="Pages" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={cn(circle, "border border-line-strong text-brown-800")}>
          <Icon name="chevronLeft" size={18} />
        </Link>
      ) : null}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-2">
          {i > 0 && p - (pages[i - 1] ?? p) > 1 ? <span className="px-1 text-muted">…</span> : null}
          <Link
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(circle, p === page ? "bg-brown-800 font-semibold text-cream" : "border border-line-strong text-brown-800")}
          >
            {p}
          </Link>
        </span>
      ))}
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={cn(circle, "border border-line-strong text-brown-800")}>
          <Icon name="chevronRight" size={18} />
        </Link>
      ) : null}
    </nav>
  );
}
