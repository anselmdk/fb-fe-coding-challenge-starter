import type {
  Incident,
  IncidentSeverity,
  IncidentStatus,
  User,
} from "../../../../api";

export type Mode = "create" | "edit";

export type FormState = {
  title: string;
  description: string;
  severity: IncidentSeverity;
  assigneeId: string | null;
  status: IncidentStatus;
};

export const DESCRIPTION_MAX = 500;

export const defaultSeverity: IncidentSeverity = "Medium";
export const defaultStatus: IncidentStatus = "Open";

export const copy = {
  descriptionHelper: (max: number) => `Max ${max} characters.`,
  editSubtitle: "Update incident fields and save changes.",
  createSubtitle: "Create a new incident and assign an owner.",
  missingIncident: "Missing incident data for edit.",
};

export const severityOptions = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
  { value: "Critical", label: "Critical" },
] as const;

export const statusOptions = [
  { value: "Open", label: "Open" },
  { value: "In Progress", label: "In Progress" },
  { value: "Resolved", label: "Resolved" },
] as const;

export const getAssigneeOptions = (mode: Mode, users: User[]) => [
  { value: "", label: mode === "create" ? "Select a user" : "Unassigned" },
  ...users.map((u) => ({ value: u.id, label: u.name })),
];

export const getInitialState = (mode: Mode, incident?: Incident): FormState => {
  if (mode === "edit" && incident) {
    return {
      title: incident.title ?? "",
      description: incident.description ?? "",
      severity: incident.severity,
      assigneeId: incident.assigneeId ?? null,
      status: incident.status,
    };
  }

  return {
    title: "",
    description: "",
    severity: defaultSeverity,
    assigneeId: null,
    status: defaultStatus,
  };
};

export const validate = (mode: Mode, state: FormState) => {
  const title = state.title.trim();

  const titleError =
    title.length === 0
      ? "Title is required"
      : title.length < 3
        ? "Title must be at least 3 characters"
        : null;

  const descriptionError =
    state.description.length > DESCRIPTION_MAX
      ? `Description must be at most ${DESCRIPTION_MAX} characters`
      : null;

  const assigneeError =
    mode === "create" && !state.assigneeId ? "Assignee is required" : null;

  return { titleError, descriptionError, assigneeError };
};

export const buildPatch = (initial: FormState, current: FormState) => {
  const patch: Partial<
    Pick<
      Incident,
      "title" | "description" | "severity" | "assigneeId" | "status"
    >
  > = {};

  const nextTitle = current.title.trim();
  const initialTitle = initial.title.trim();

  if (nextTitle !== initialTitle) patch.title = nextTitle;
  if (current.description !== initial.description)
    patch.description = current.description;
  if (current.severity !== initial.severity) patch.severity = current.severity;
  if (current.assigneeId !== initial.assigneeId)
    patch.assigneeId = current.assigneeId;
  if (current.status !== initial.status) patch.status = current.status;

  return patch;
};
