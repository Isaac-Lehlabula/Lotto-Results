import {
  FeaturedResultCardSkeleton,
  ResultCardSkeleton,
} from "@/components/results/ResultCardSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:gap-12">
      <FeaturedResultCardSkeleton />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <ResultCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
