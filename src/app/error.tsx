"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-[#034102] text-[#B6FE00] flex items-center justify-center p-6 paper-grain">
      <div className="max-w-lg w-full bg-[#FDFBE8] text-[#013900] rounded-3xl p-8 text-center shadow-xl">
        <span className="inline-block px-3 py-1 rounded-full bg-[#FA8005] text-[#013900] font-heading font-extrabold uppercase text-xs">
          Unexpected Error
        </span>
        <h1 className="mt-4 font-heading font-extrabold uppercase text-5xl leading-[0.88]">
          Something Came Unstuck
        </h1>
        <p className="mt-3 font-body text-sm text-[#0D470C]">
          {error?.message || "An unexpected rendering error occurred."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-2.5 rounded-full bg-[#013900] text-[#B6FE00] font-heading font-extrabold uppercase text-sm"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full border-2 border-[#013900] text-[#013900] font-heading font-extrabold uppercase text-sm no-underline"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
