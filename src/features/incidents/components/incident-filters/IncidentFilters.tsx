import * as React from "react";
import { controlBase } from "../../classes/IncidentFiltersClasses.ts";

export type IncidentFiltersState = {
  status: string;
  severity: string;
  assigneeId: string;
  title: string;
};

type Option = { value: string; label: string };

type IncidentFiltersProps = {
  value: IncidentFiltersState;
  onChange: (next: IncidentFiltersState) => void;
  statusOptions: Option[];
  severityOptions: Option[];
  assigneeOptions: Option[];
};

type FilterKey = keyof IncidentFiltersState;

const EMPTY_FILTERS: IncidentFiltersState = {
  status: "",
  severity: "",
  assigneeId: "",
  title: "",
};

const IncidentFilters = ({
  value,
  onChange,
  statusOptions,
  severityOptions,
  assigneeOptions,
}: IncidentFiltersProps) => {
  const hasActiveFilters =
    value.status || value.severity || value.assigneeId || value.title;

  const handleFilterChange =
    (key: FilterKey) =>
    (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
      onChange({
        ...value,
        [key]: e.target.value,
      });
    };

  const handleClearAll = () => {
    onChange(EMPTY_FILTERS);
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="w-full sm:w-[160px]">
          <select
            className={`${controlBase} w-full`}
            value={value.status}
            onChange={handleFilterChange("status")}
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-[160px]">
          <select
            className={`${controlBase} w-full`}
            value={value.severity}
            onChange={handleFilterChange("severity")}
          >
            {severityOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-[200px]">
          <select
            className={`${controlBase} w-full`}
            value={value.assigneeId}
            onChange={handleFilterChange("assigneeId")}
          >
            {assigneeOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full min-w-0 flex-1 sm:min-w-[220px]">
          <input
            className={`${controlBase} w-full placeholder:text-slate-400`}
            value={value.title}
            onChange={handleFilterChange("title")}
            placeholder="Search title…"
          />
        </div>

        <button
          type="button"
          onClick={handleClearAll}
          disabled={!hasActiveFilters}
          className={[
            "h-8 w-full rounded-md px-2.5 text-sm font-medium sm:w-auto",
            hasActiveFilters
              ? "text-slate-600 hover:bg-slate-100"
              : "cursor-not-allowed text-slate-300",
          ].join(" ")}
        >
          Clear all
        </button>
      </div>
    </div>
  );
};

export default IncidentFilters;
