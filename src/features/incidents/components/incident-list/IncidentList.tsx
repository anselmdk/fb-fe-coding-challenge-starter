import type { Incident, User } from "../../../../api";
import IncidentListItem from "./IncidentListItem";

type IncidentListProps = {
  incidents: Incident[];
  usersById: Map<string, User>;
  onEdit?: (incident: Incident) => void;
  onDelete?: (incident: Incident) => void;
};

const IncidentList = ({
  incidents,
  usersById,
  onEdit,
  onDelete,
}: IncidentListProps) => {
  if (incidents.length === 0) {
    return <div className="p-6 text-slate-500">No incidents found.</div>;
  }

  return (
    <ul className="divide-y divide-slate-200">
      {incidents.map((incident) => (
        <IncidentListItem
          key={incident.id}
          incident={incident}
          usersById={usersById}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default IncidentList;
