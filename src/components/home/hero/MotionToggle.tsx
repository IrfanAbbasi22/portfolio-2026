/** Pauses or resumes everything in the hero that moves by itself. Not rendered for
 *  visitors who asked for reduced motion: nothing moves for them in the first place. */
export default function MotionToggle({
  isPaused,
  onToggle,
  className,
}: {
  isPaused: boolean;
  onToggle: () => void;
  className: string;
}) {
  const label = isPaused ? "Play animations" : "Pause animations";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className={`absolute right-0 h-11 w-11 cursor-pointer items-center justify-center rounded-full text-navy ring-1 ring-inset ring-navy/25 transition-colors hover:bg-navy hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral motion-reduce:hidden ${className}`}
    >
      <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
        {isPaused ? <path d="M4 2v12l10-6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}
      </svg>
    </button>
  );
}
