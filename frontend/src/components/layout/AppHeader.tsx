import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { RefreshButton } from "@/components/shared/RefreshButton";
import { SearchBar } from "@/components/shared/SearchBar";
import { GRANDMAS_NUMBERS_URL } from "@/lib/promotions";
import { LogoMark } from "./LogoMark";

const NAV_LINKS = [
  { href: "/", label: "Latest Results" },
  { href: "/history", label: "History" },
  { href: "/games", label: "Games" },
  { href: "/notifications", label: "Notifications" },
];

export function AppHeader() {
  const today = new Date().toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <header className="safe-top sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <LogoMark />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-heading text-base leading-none tracking-wide sm:text-lg">
              LuckyNumbersResults
            </span>
            <span className="hidden truncate text-[11px] font-medium text-muted-foreground sm:block">
              {today}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={GRANDMAS_NUMBERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Grandmas Numbers — opens a separate website"
            title="Grandmas Numbers — opens a separate website"
            className="flex items-center gap-1.5 rounded-full bg-game-lotto-plus-2 px-3 py-2 text-sm font-bold text-white shadow-card transition-transform hover:scale-105 hover:shadow-card-lg sm:px-3.5"
          >
            <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Grandmas Numbers</span>
          </a>
          <SearchBar />
          <RefreshButton />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
