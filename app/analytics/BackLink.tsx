import Link from "next/link";

/** Back to the portfolio. The arrow is drawn like LinkArrow and leans back on hover. */
export function BackLink({ children, className = "" }: { children: string; className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-1.5 rounded-input text-meta text-smoke transition-colors duration-150 ease-ui hover:text-ink ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-[1.1em] shrink-0 transition-[translate] duration-200 ease-ui group-hover:-translate-x-0.5 group-focus-visible:-translate-x-0.5 motion-reduce:transition-none"
      >
        <path
          d="M13 8H3m4-4L3 8l4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {children}
    </Link>
  );
}
