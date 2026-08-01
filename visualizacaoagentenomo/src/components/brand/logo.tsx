import { cn } from "@/lib/utils";

export function NomoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 107.32 119.74"
      className={cn("h-6 w-6", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M-4.52,71.86h47.93c10.42,0,18.87,8.46,18.87,18.87v6.03H14.36c-10.42,0-18.87-8.46-18.87-18.87v-6.03h0Z"
        transform="translate(68.08 4.27) rotate(45)"
      />
      <path
        d="M45.03,22.98h47.93c10.42,0,18.87,8.46,18.87,18.87v6.03h-47.93c-10.42,0-18.87-8.46-18.87-18.87v-6.03h0Z"
        transform="translate(108.84 115.94) rotate(-135)"
      />
      <path
        d="M-13.77,47.94h116.81c9.75,0,17.67,7.92,17.67,17.67v7.24H3.9c-9.75,0-17.67-7.92-17.67-17.67v-7.24h0Z"
        transform="translate(58.36 -20.12) rotate(45)"
      />
    </svg>
  );
}

export function NomoLogo({
  className,
  showStudio = true,
}: {
  className?: string;
  showStudio?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <NomoMark className="h-6 w-6 text-primary" />
      <span className="font-display text-xl font-bold leading-none tracking-tight">
        nomo
      </span>
      {showStudio && (
        <span className="mt-0.5 text-xs font-medium text-muted-foreground">
          studio
        </span>
      )}
    </div>
  );
}
