import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LotteryGame } from "@/types/lottery";

export interface HistoryFilterValues {
  gameCode: string;
  dateFrom: string;
  dateTo: string;
  year: string;
  month: string;
  drawNumber: string;
  winningNumber: string;
}

export const EMPTY_HISTORY_FILTERS: HistoryFilterValues = {
  gameCode: "",
  dateFrom: "",
  dateTo: "",
  year: "",
  month: "",
  drawNumber: "",
  winningNumber: "",
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface HistoryFilterFormProps {
  games: LotteryGame[];
  values: HistoryFilterValues;
  onChange: (values: HistoryFilterValues) => void;
  onApply: () => void;
  onClear: () => void;
  idPrefix: string;
}

const fieldClasses =
  "h-10 w-full rounded-lg border border-input bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelClasses = "text-xs font-semibold text-muted-foreground";

export function HistoryFilterForm({
  games,
  values,
  onChange,
  onApply,
  onClear,
  idPrefix,
}: HistoryFilterFormProps) {
  function set<K extends keyof HistoryFilterValues>(key: K, value: string) {
    onChange({ ...values, [key]: value });
  }

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onApply();
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-game`} className={labelClasses}>
          Game
        </label>
        <select
          id={`${idPrefix}-game`}
          className={fieldClasses}
          value={values.gameCode}
          onChange={(e) => set("gameCode", e.target.value)}
        >
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g.code} value={g.code}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-from`} className={labelClasses}>
            From
          </label>
          <input
            id={`${idPrefix}-from`}
            type="date"
            className={fieldClasses}
            value={values.dateFrom}
            onChange={(e) => set("dateFrom", e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-to`} className={labelClasses}>
            To
          </label>
          <input
            id={`${idPrefix}-to`}
            type="date"
            className={fieldClasses}
            value={values.dateTo}
            onChange={(e) => set("dateTo", e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-year`} className={labelClasses}>
            Year
          </label>
          <input
            id={`${idPrefix}-year`}
            type="number"
            inputMode="numeric"
            placeholder="e.g. 2026"
            className={fieldClasses}
            value={values.year}
            onChange={(e) => set("year", e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-month`} className={labelClasses}>
            Month
          </label>
          <select
            id={`${idPrefix}-month`}
            className={fieldClasses}
            value={values.month}
            onChange={(e) => set("month", e.target.value)}
          >
            <option value="">Any month</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-draw-number`} className={labelClasses}>
          Draw number
        </label>
        <input
          id={`${idPrefix}-draw-number`}
          type="number"
          inputMode="numeric"
          placeholder="e.g. 2540"
          className={fieldClasses}
          value={values.drawNumber}
          onChange={(e) => set("drawNumber", e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-winning-number`} className={labelClasses}>
          Winning number
        </label>
        <input
          id={`${idPrefix}-winning-number`}
          type="number"
          inputMode="numeric"
          placeholder="e.g. 7"
          className={fieldClasses}
          value={values.winningNumber}
          onChange={(e) => set("winningNumber", e.target.value)}
        />
      </div>

      <div className="mt-1 flex gap-2">
        <Button type="submit" className="flex-1">
          Apply filters
        </Button>
        <Button type="button" variant="outline" onClick={onClear} className="gap-1.5">
          <RotateCcw className="size-4" />
          Clear
        </Button>
      </div>
    </form>
  );
}
