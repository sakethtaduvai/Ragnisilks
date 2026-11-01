import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ivory px-4 text-center">
      <Image src="/brand/mark-brown.png" alt="" width={72} height={69} />
      <h1 className="font-display text-5xl font-semibold text-brown-800">This saree has found a new home</h1>
      <p className="max-w-md text-muted">The page you&apos;re looking for has moved or the saree is sold. Browse similar pattu sarees instead.</p>
      <Link href="/" className="rounded-full bg-brown-800 px-7 py-3.5 font-semibold text-cream">Back to Ragni Silks</Link>
    </main>
  );
}
