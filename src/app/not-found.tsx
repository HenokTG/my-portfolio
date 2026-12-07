import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">404</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">That page is not here.</h1>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink"
      >
        Back home
      </Link>
    </main>
  );
}
