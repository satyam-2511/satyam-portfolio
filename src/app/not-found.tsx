import Link from "next/link";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--color-bg-main)] text-[var(--color-dark)] flex flex-col items-center justify-center px-6 py-20 text-center paper-grain">
      <TagChip bg="var(--color-dark)" ink="var(--color-accent)" tiltDeg={-2}>
        404 · PAGE NOT FOUND
      </TagChip>
      <div className="mt-6">
        <WarpedText
          as="h1"
          lines={["NOTHING", "STUCK HERE"]}
          arcDrop="1.4vw"
          arcTilt="6deg"
          className="text-[13vw] max-[743px]:text-[21vw] leading-[0.8]"
        />
      </div>
      <p className="mt-6 font-body font-semibold text-base md:text-lg max-w-md text-[var(--color-text-muted)]">
        That case study or page could not be found, or has not been published yet.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="px-7 py-3 rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] font-heading font-extrabold uppercase text-lg no-underline hover:scale-105 transition-transform"
        >
          Return Home
        </Link>
        <Link
          href="/#work-explorer"
          className="px-7 py-3 rounded-full border-2 border-[var(--color-dark)] bg-[var(--color-bg-secondary)] text-[var(--color-dark)] font-heading font-extrabold uppercase text-lg no-underline hover:bg-[var(--color-dark)] hover:text-[var(--color-bg-main)] transition-colors"
        >
          Browse Case Studies
        </Link>
      </div>
    </main>
  );
}
