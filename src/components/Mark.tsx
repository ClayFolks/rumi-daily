import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-11", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#14110e" />
      <rect x="7" y="7" width="50" height="50" rx="6" fill="#f3e6c8" />
      <rect
        x="11"
        y="11"
        width="42"
        height="42"
        rx="3"
        fill="none"
        stroke="#9d3a32"
        strokeWidth="1.5"
      />
      <g transform="translate(32 31)">
        <ellipse cx="0" cy="-8" rx="6" ry="8" fill="#9d3a32" />
        <ellipse cx="7" cy="-2" rx="6" ry="8" fill="#9d3a32" />
        <ellipse cx="4" cy="7" rx="6" ry="8" fill="#9d3a32" />
        <ellipse cx="-4" cy="7" rx="6" ry="8" fill="#9d3a32" />
        <ellipse cx="-7" cy="-2" rx="6" ry="8" fill="#9d3a32" />
        <circle r="3.2" fill="#e09a2b" />
      </g>
    </svg>
  );
}
