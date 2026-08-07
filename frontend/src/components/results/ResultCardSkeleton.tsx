import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function ResultCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border bg-card p-4 shadow-card", className)}>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="mt-2 h-3 w-32 rounded-full" />
      <div className="mt-3 flex gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="size-8 shrink-0 rounded-full" />
        ))}
      </div>
      <Skeleton className="mt-3 h-4 w-28 rounded-full" />
    </div>
  );
}

export function FeaturedResultCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-3xl border bg-card p-5 shadow-card-lg sm:p-7", className)}>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-32 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
      <Skeleton className="mt-2 h-3.5 w-48 rounded-full" />
      <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:justify-start">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="size-12 shrink-0 rounded-full sm:size-14" />
        ))}
      </div>
      <div className="mt-6 flex items-end justify-between border-t pt-5">
        <Skeleton className="h-9 w-36 rounded-lg" />
        <Skeleton className="h-4 w-28 rounded-full" />
      </div>
    </div>
  );
}
