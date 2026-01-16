import type { Incident } from "../../../api";

export const UNASSIGNED_VALUE = "__unassigned__";

export type IncidentFiltersState = {
  status: string;
  severity: string;
  assigneeId: string;
  title: string;
};

export const applyIncidentFilters=(
  incidents: Incident[],
  filters: IncidentFiltersState,
): Incident[] =>{
  const titleQuery = filters.title.trim().toLowerCase();

  return incidents.filter((inc) => {
    if ((filters.status && inc.status !== filters.status)||(filters.severity && inc.severity !== filters.severity)) return false;

    if (filters.assigneeId) {
      if (filters.assigneeId === UNASSIGNED_VALUE) {
        if (inc.assigneeId !== null) return false;
      } else if (inc.assigneeId !== filters.assigneeId) {
        return false;
      }
    }

    if (titleQuery && !inc.title.toLowerCase().includes(titleQuery)) return false;

    return true;
  });
}
