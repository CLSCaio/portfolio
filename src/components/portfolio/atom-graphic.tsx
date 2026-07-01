export function AtomGraphic() {
  return (
    <div className="relative flex size-72 items-center justify-center sm:size-80 lg:size-96">
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl" />

      <svg
        viewBox="0 0 200 200"
        className="size-full text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <circle cx="100" cy="100" r="6" fill="currentColor" />
        <ellipse
          cx="100"
          cy="100"
          rx="80"
          ry="30"
          stroke="currentColor"
          strokeWidth="2"
          className="origin-center animate-[spin_12s_linear_infinite]"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="80"
          ry="30"
          stroke="currentColor"
          strokeWidth="2"
          className="origin-center rotate-60 animate-[spin_14s_linear_infinite_reverse]"
        />
        <ellipse
          cx="100"
          cy="100"
          rx="80"
          ry="30"
          stroke="currentColor"
          strokeWidth="2"
          className="origin-center rotate-[120deg] animate-[spin_16s_linear_infinite]"
        />
        <circle cx="180" cy="100" r="5" fill="currentColor" />
        <circle cx="55" cy="45" r="4" fill="currentColor" />
        <circle cx="55" cy="155" r="4" fill="currentColor" />
      </svg>
    </div>
  );
}
