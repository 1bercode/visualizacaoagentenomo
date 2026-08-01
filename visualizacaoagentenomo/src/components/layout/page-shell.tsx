import { cn } from "@/lib/utils";

export function PageShell({
  title,
  children,
  className,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("flex-1 space-y-6 animate-fade-in", className)}>
      {title && (
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
          {title}
        </h1>
      )}
      {children}
    </main>
  );
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="space-y-1">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
