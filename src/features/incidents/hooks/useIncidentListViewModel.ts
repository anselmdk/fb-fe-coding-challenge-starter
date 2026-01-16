import * as React from "react";
import type { Incident, User } from "../../../api";
import { mapUsersById } from "../utils/mapUsersById.ts";
import {
  applyIncidentFilters,
  type IncidentFiltersState,
} from "../domain/filters";
import {
  buildAssigneeOptions,
  buildSeverityOptions,
  buildStatusOptions,
  type Option,
} from "../domain/options";

const DEFAULT_FILTERS: IncidentFiltersState = {
  status: "",
  severity: "",
  assigneeId: "",
  title: "",
};

type Args = {
  incidents: Incident[] | undefined;
  users: User[] | undefined;
};

export const useIncidentListViewModel = ({ incidents, users }: Args) => {
  const [filters, setFilters] =
    React.useState<IncidentFiltersState>(DEFAULT_FILTERS);

  const allIncidents = incidents ?? [];

  const usersById = React.useMemo(() => mapUsersById(users), [users]);

  const statusOptions = React.useMemo<Option[]>(
    () => buildStatusOptions(allIncidents),
    [allIncidents],
  );

  const severityOptions = React.useMemo<Option[]>(
    () => buildSeverityOptions(allIncidents),
    [allIncidents],
  );

  const assigneeOptions = React.useMemo<Option[]>(
    () => buildAssigneeOptions(users),
    [users],
  );

  const filteredIncidents = React.useMemo<Incident[]>(
    () => applyIncidentFilters(allIncidents, filters),
    [allIncidents, filters],
  );

  return {
    filters,
    setFilters,
    usersById,
    statusOptions,
    severityOptions,
    assigneeOptions,
    filteredIncidents,
  };
};
