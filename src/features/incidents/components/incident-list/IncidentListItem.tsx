import type { Incident, User } from "../../../../api";
import { formatDate } from "../../utils/formatDate";
import { getBadgeClasses } from "../../utils/getBadgeClasses";
import IncidentListActions from "./IncidentListActions";
import IncidentStatusHistory from "./IncidentStatusHistory";

type IncidentListItemProps = {
  incident: Incident;
  usersById: Map<string, User>;
  onEdit?: (incident: Incident) => void;
  onDelete?: (incident: Incident) => void;
};

const IncidentListItem = ({
  incident,
  usersById,
  onEdit,
  onDelete,
}: IncidentListItemProps) => {
  const assignee = incident.assigneeId
    ? (usersById.get(incident.assigneeId)?.name ?? "Unknown user")
    : "Unassigned";

  const statusBadgeClasses = getBadgeClasses("status", incident.status);
  const severityBadgeClasses = getBadgeClasses("severity", incident.severity);

  const description =
    incident.description?.trim().length > 0
      ? incident.description
      : "No description provided.";

  return (
    <li className="flex items-start gap-4 px-6 py-4">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-base font-semibold text-danskebank-primary">
            {incident.title}
          </h2>

          <span className={statusBadgeClasses}>{incident.status}</span>
          <span className={severityBadgeClasses}>{incident.severity}</span>
        </div>

        <p className="mt-1 text-left text-sm text-slate-600 line-clamp-2">
          {description}
        </p>

        <div className="mt-2 flex flex-wrap gap-x-4 text-xs text-slate-500">
          <span>
            <strong>Assignee:</strong> {assignee}
          </span>
          <span>
            <strong>Created:</strong> {formatDate(incident.createdAt)}
          </span>
          <span>
            <strong>Updated:</strong> {formatDate(incident.updatedAt)}
          </span>
        </div>

        <IncidentStatusHistory incident={incident} usersById={usersById} />
      </div>

      <IncidentListActions
        incident={incident}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </li>
  );
};

export default IncidentListItem;
