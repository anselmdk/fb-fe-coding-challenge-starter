import type { Incident, User } from "../../../api";
import { UNASSIGNED_VALUE } from "./filters";

export type Option = { value: string; label: string };

const uniqOptions=(values: string[], allLabel: string): Option[]=> {
  const set = new Set(values.map((v) => v.trim()).filter(Boolean));
  const sorted = Array.from(set).sort((a, b) => a.localeCompare(b));
  return [{ value: "", label: allLabel }, ...sorted.map((v) => ({ value: v, label: v }))];
}

export const buildStatusOptions=(incidents: Incident[]): Option[] =>{
  return uniqOptions(incidents.map((i) => i.status), "All statuses");
}

export const buildSeverityOptions = (incidents: Incident[]): Option[]=> {
  return uniqOptions(incidents.map((i) => i.severity), "All severities");
}

export const  buildAssigneeOptions=(users: User[] | undefined): Option[] =>{
  const base: Option[] = [
    { value: "", label: "All assignees" },
    { value: UNASSIGNED_VALUE, label: "Unassigned" },
  ];

  const list = (users ?? [])
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((u) => ({ value: u.id, label: u.name }));

  return [...base, ...list];
}
