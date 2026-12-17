import Link from "next/link";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#B6FE00] text-[#013900] flex flex-col items-center justify-center px-6 py-20 text-center paper-grain">
      <TagChip bg="#013900" ink="#B6FE00" tiltDeg={-2}>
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
      <p className="mt-6 font-body font-semibold text-base md:text-lg max-w-md text-[#0D470C]">
        That case study or page could not be found, or has not been published yet.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="px-7 py-3 rounded-full bg-[#013900] text-[#B6FE00] font-heading font-extrabold uppercase text-lg no-underline hover:scale-105 transition-transform"
        >
          Return Home
        </Link>
        <Link
          href="/#work-explorer"
          className="px-7 py-3 rounded-full border-2 border-[#013900] text-[#013900] font-heading font-extrabold uppercase text-lg no-underline hover:bg-[#013900] hover:text-[#B6FE00] transition-colors"
        >
          Browse Case Studies
        </Link>
      </div>
    </main>
  );
}
