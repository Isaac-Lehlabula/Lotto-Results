import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <EmptyState
        icon={SearchX}
        title="We couldn't find that page"
        description="The draw or page you're looking for may have moved, or hasn't been published yet."
        action={
          <Button render={<Link href="/" />} nativeButton={false}>
            Back to latest results
          </Button>
        }
      />
    </div>
  );
}
