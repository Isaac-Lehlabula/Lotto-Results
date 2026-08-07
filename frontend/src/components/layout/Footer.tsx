import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { GRANDMAS_NUMBERS_URL } from "@/lib/promotions";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t bg-surface-sunken">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark />
              <p className="font-heading text-lg leading-none tracking-wide">
                LuckyNumbersResults
              </p>
            </div>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              The fastest, clearest way to check the latest lottery results.
              Not affiliated with any national lottery operator.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-foreground">Explore</span>
              <Link href="/" className="text-muted-foreground hover:text-foreground">
                Latest Results
              </Link>
              <Link href="/history" className="text-muted-foreground hover:text-foreground">
                History
              </Link>
              <Link href="/games" className="text-muted-foreground hover:text-foreground">
                Games
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-foreground">More</span>
              <a
                href={GRANDMAS_NUMBERS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground"
              >
                Grandmas Numbers
              </a>
              <Link href="/notifications" className="text-muted-foreground hover:text-foreground">
                Notifications
              </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © {year} LuckyNumbersResults. Results are published as soon as they are
          verified and may be subject to correction.
        </p>
      </div>
    </footer>
  );
}
