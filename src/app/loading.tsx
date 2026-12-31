export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[var(--color-bg-main)] text-[var(--color-dark)] flex flex-col items-center justify-center p-6 paper-grain"
      role="status"
      aria-busy="true"
      aria-label="Loading portfolio content"
    >
      <div className="w-20 h-20 rounded-full border-4 border-[var(--color-dark)] border-t-[var(--color-accent)] animate-spin" />
      <p className="mt-5 font-heading font-extrabold uppercase text-2xl tracking-tight">
        Unrolling Portfolio…
      </p>
    </div>
  );
}
