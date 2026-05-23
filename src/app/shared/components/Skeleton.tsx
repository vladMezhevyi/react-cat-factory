interface SkeletonProps {
  className?: string;
  ariaLabel?: string;
}

export default function Skeleton({ ariaLabel, className }: SkeletonProps) {
  const label = ariaLabel || "Loading content";

  return (
    <div
      aria-label={label}
      className={`animate-pulse bg-gray-300 rounded-sm ${className}`}
    ></div>
  );
}
