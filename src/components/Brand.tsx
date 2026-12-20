export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <path d="M6 3h12l3 5-9 13L3 8z" />
        <path d="M3 8h18M9 3 6 8l6 13 6-13-3-5" />
      </svg>
      <span className="font-serif text-2xl leading-none font-semibold">Rosagratia</span>
    </span>
  );
}
