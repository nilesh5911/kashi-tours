import { ArrowLeft } from "lucide-react";

interface NotFoundProps {
  onReturnHome: () => void;
}

export default function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-28 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#e5c299]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#f4eee4]">
        We Could Not Find That Route
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#c7c1b8] leading-relaxed">
        The page you requested does not exist or has moved. Return to KASI TOURS to explore our Varanasi taxi service and temple tour packages.
      </p>
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onReturnHome();
        }}
        className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#c5a880] px-7 text-xs font-bold uppercase tracking-[0.14em] text-[#17130d] transition hover:bg-[#d8bd96]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </a>
    </section>
  );
}
