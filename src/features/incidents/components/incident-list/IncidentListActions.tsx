import type { Incident } from "../../../../api";
import * as React from "react";

type IncidentListActionsProps = {
  incident: Incident;
  onEdit?: (incident: Incident) => void;
  onDelete?: (incident: Incident) => void;
};

const IncidentListActions = ({
  incident,
  onEdit,
  onDelete,
}: IncidentListActionsProps) => {
  const handleEdit = React.useCallback(() => {
    onEdit?.(incident);
  }, [incident, onEdit]);

  const handleDelete = React.useCallback(() => {
    onDelete?.(incident);
  }, [incident, onDelete]);

  return (
    <div className="flex shrink-0 gap-2">
      <button
        type="button"
        onClick={handleEdit}
        className="rounded-md border border-slate-300 bg-danskebank-secondary px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
      >
        Edit
      </button>

      <button
        type="button"
        onClick={handleDelete}
        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
      >
        Delete
      </button>
    </div>
  );
};

export default IncidentListActions;
