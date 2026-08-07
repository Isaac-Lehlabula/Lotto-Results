"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { LotteryGame } from "@/types/lottery";
import {
  EMPTY_HISTORY_FILTERS,
  HistoryFilterForm,
  type HistoryFilterValues,
} from "./HistoryFilterForm";

function valuesFromSearchParams(params: URLSearchParams): HistoryFilterValues {
  return {
    gameCode: params.get("game") ?? "",
    dateFrom: params.get("dateFrom") ?? "",
    dateTo: params.get("dateTo") ?? "",
    year: params.get("year") ?? "",
    month: params.get("month") ?? "",
    drawNumber: params.get("drawNumber") ?? "",
    winningNumber: params.get("winningNumber") ?? "",
  };
}

function toSearchParams(values: HistoryFilterValues): URLSearchParams {
  const params = new URLSearchParams();
  if (values.gameCode) params.set("game", values.gameCode);
  if (values.dateFrom) params.set("dateFrom", values.dateFrom);
  if (values.dateTo) params.set("dateTo", values.dateTo);
  if (values.year) params.set("year", values.year);
  if (values.month) params.set("month", values.month);
  if (values.drawNumber) params.set("drawNumber", values.drawNumber);
  if (values.winningNumber) params.set("winningNumber", values.winningNumber);
  return params;
}

export function HistoryFilters({ games }: { games: LotteryGame[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [values, setValues] = useState<HistoryFilterValues>(() =>
    valuesFromSearchParams(searchParams)
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  const activeCount = useMemo(
    () => Object.values(values).filter(Boolean).length,
    [values]
  );

  function apply() {
    const params = toSearchParams(values);
    router.push(params.size > 0 ? `${pathname}?${params.toString()}` : pathname);
    setSheetOpen(false);
  }

  function clear() {
    setValues(EMPTY_HISTORY_FILTERS);
    router.push(pathname);
    setSheetOpen(false);
  }

  return (
    <>
      {/* Desktop: persistent sticky panel */}
      <aside className="hidden lg:sticky lg:top-20 lg:block lg:h-fit lg:w-72 lg:shrink-0 lg:rounded-2xl lg:border lg:bg-card lg:p-5 lg:shadow-card">
        <h2 className="mb-4 text-sm font-extrabold uppercase tracking-wide text-muted-foreground">
          Filters
        </h2>
        <HistoryFilterForm
          games={games}
          values={values}
          onChange={setValues}
          onApply={apply}
          onClear={clear}
          idPrefix="desktop"
        />
      </aside>

      {/* Mobile: sticky trigger + bottom sheet */}
      <div className="lg:hidden">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger render={<Button variant="outline" className="gap-2" />}>
            <SlidersHorizontal className="size-4" />
            Filters
            {activeCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {activeCount}
              </span>
            )}
          </SheetTrigger>
          <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
            <SheetHeader>
              <SheetTitle>Filter history</SheetTitle>
            </SheetHeader>
            <div className="px-4">
              <HistoryFilterForm
                games={games}
                values={values}
                onChange={setValues}
                onApply={apply}
                onClear={clear}
                idPrefix="mobile"
              />
            </div>
            <SheetFooter />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
