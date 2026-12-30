import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0b0c] px-4 text-center text-[#f3efe8]">
      <p className="font-mono text-xs tracking-[0.2em] text-[#d4af6a] uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#9a948a]">
        The link you followed may be broken or the page may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-[#d4af6a] px-5 text-sm font-semibold text-[#0f0e0b] transition-colors hover:bg-[#e7cca0]"
      >
        Back to Home
      </Link>
    </div>
  );
}
