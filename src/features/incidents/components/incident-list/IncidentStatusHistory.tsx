import * as React from "react";
import type { Incident, User } from "../../../../api";
import { formatDate } from "../../utils/formatDate";
import { getBadgeClasses } from "../../utils/getBadgeClasses";

type IncidentStatusHistoryProps = {
  incident: Incident;
  usersById: Map<string, User>;
};

const IncidentStatusHistory = ({
  incident,
  usersById,
}: IncidentStatusHistoryProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const history = incident.statusHistory ?? [];
  if (history.length === 0) return null;

  const toggle = () => setIsOpen((v) => !v);

  return (
    <div className="mt-3 text-left">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 text-sm font-medium text-danskebank-accent"
      >
        <span
          aria-hidden
          className={`transition-transform ${isOpen ? "rotate-90" : "rotate-0"}`}
        >
          ▶
        </span>
        {isOpen ? "Hide status history" : "Show status history"}
      </button>

      {isOpen && (
        <div className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-3">
          <ul className="space-y-2">
            {history.map((h) => {
              const by =
                usersById.get(h.changedBy)?.name ??
                (h.changedBy === "current-user" ? "You" : "Unknown user");

              return (
                <li
                  key={`${incident.id}-${h.changedAt}-${h.status}`}
                  className="flex flex-wrap items-center gap-2 text-sm text-slate-700"
                >
                  <span className={getBadgeClasses("status", h.status)}>
                    {h.status}
                  </span>

                  <span className="text-slate-500">by</span>
                  <span className="font-medium text-slate-800">{by}</span>

                  <span className="text-slate-400">•</span>

                  <span className="text-slate-600">
                    {formatDate(h.changedAt)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default IncidentStatusHistory;
