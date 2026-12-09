import Image from "next/image";

export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-ink text-paper" aria-busy="true" aria-label="Loading Ankahi">
      <div className="flex flex-col items-center gap-6">
        <Image src="/images/brand/logo.svg" alt="Ankahi" width={96} height={60} priority className="h-auto w-24" />
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-paper-muted">
          <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border border-paper/25 border-t-theatre-red-bright motion-reduce:animate-none" />
          <span>Taking the stage</span>
        </div>
      </div>
    </main>
  );
}
